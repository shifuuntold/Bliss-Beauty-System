import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { phoneNumber, amount, accountReference, transactionDesc } = await req.json();

    // Validate inputs
    if (!phoneNumber || !amount) {
      return new Response(
        JSON.stringify({ error: 'Phone number and amount are required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Processing M-Pesa payment:', { phoneNumber, amount, accountReference });

    const consumerKey = Deno.env.get('MPESA_CONSUMER_KEY');
    const consumerSecret = Deno.env.get('MPESA_CONSUMER_SECRET');
    const passkey = Deno.env.get('MPESA_PASSKEY');
    const businessShortCode = '247247'; // PayBill business number
    const accountNumber = '7917137'; // Account number for the paybill

    if (!consumerKey || !consumerSecret || !passkey) {
      console.error('Missing M-Pesa credentials');
      return new Response(
        JSON.stringify({ error: 'M-Pesa configuration incomplete' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get OAuth token - Try sandbox first, then production
    const auth = btoa(`${consumerKey}:${consumerSecret}`);
    
    // Determine API endpoint - try sandbox first for testing
    // For production, change to: 'https://api.safaricom.co.ke'
    const sandboxUrl = 'https://sandbox.safaricom.co.ke';
    const productionUrl = 'https://api.safaricom.co.ke';
    
    // Try sandbox first
    let apiBaseUrl = sandboxUrl;
    let tokenResponse = await fetch(
      `${apiBaseUrl}/oauth/v1/generate?grant_type=client_credentials`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Basic ${auth}`,
        },
      }
    );

    // If sandbox fails, try production
    if (!tokenResponse.ok) {
      console.log('Sandbox auth failed, trying production...');
      apiBaseUrl = productionUrl;
      tokenResponse = await fetch(
        `${apiBaseUrl}/oauth/v1/generate?grant_type=client_credentials`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Basic ${auth}`,
          },
        }
      );
    }

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      console.error('Failed to get OAuth token from both endpoints. Status:', tokenResponse.status);
      console.error('Response:', errorText);
      return new Response(
        JSON.stringify({ 
          error: 'Failed to authenticate with M-Pesa', 
          details: `Status: ${tokenResponse.status}`,
          hint: 'Please verify your M-Pesa credentials are correct. Get credentials from https://developer.safaricom.co.ke'
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }
    
    console.log('Successfully authenticated with M-Pesa API at:', apiBaseUrl);

    const { access_token } = await tokenResponse.json();

    // Generate timestamp and password
    const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14);
    const password = btoa(`${businessShortCode}${passkey}${timestamp}`);

    // Format phone number (remove + and ensure it starts with 254)
    let formattedPhone = phoneNumber.replace(/\D/g, '');
    if (formattedPhone.startsWith('0')) {
      formattedPhone = '254' + formattedPhone.slice(1);
    } else if (!formattedPhone.startsWith('254')) {
      formattedPhone = '254' + formattedPhone;
    }

    // Initiate STK Push - use production API
    console.log('Initiating STK Push for phone:', formattedPhone, 'amount:', amount);
    
    const stkPushResponse = await fetch(
      `${apiBaseUrl}/mpesa/stkpush/v1/processrequest`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          BusinessShortCode: businessShortCode,
          Password: password,
          Timestamp: timestamp,
          TransactionType: 'CustomerPayBillOnline',
          Amount: Math.round(amount),
          PartyA: formattedPhone,
          PartyB: businessShortCode,
          PhoneNumber: formattedPhone,
          CallBackURL: 'https://edjotqyekpscuogfzvlz.supabase.co/functions/v1/mpesa-callback',
          AccountReference: accountNumber,
          TransactionDesc: transactionDesc || 'Payment for products',
        }),
      }
    );

    const stkPushData = await stkPushResponse.json();
    console.log('STK Push response:', stkPushData);

    if (!stkPushResponse.ok || stkPushData.errorCode) {
      console.error('STK Push failed:', stkPushData);
      return new Response(
        JSON.stringify({ 
          error: stkPushData.errorMessage || 'Failed to initiate payment',
          details: stkPushData 
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'STK Push sent successfully',
        data: stkPushData,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in mpesa-stk-push function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
