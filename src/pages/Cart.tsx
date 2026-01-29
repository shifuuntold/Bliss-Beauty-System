import { Helmet } from "react-helmet-async";
import PremiumHeader from "@/components/site/PremiumHeader";
import PremiumFooter from "@/components/site/PremiumFooter";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, Trash2, MessageCircle, CreditCard, Banknote } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useShop } from "@/contexts/ShopContext";
import { toast } from "sonner";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, clearCart, getItemPrice, cartTotal } = useCart();
  const { formatKsh } = useShop();
  const [whatsappNumber, setWhatsappNumber] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"mpesa" | "delivery" | null>(null);
  const [mpesaPhone, setMpesaPhone] = useState("");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  useEffect(() => {
    const fetchWhatsAppNumber = async () => {
      try {
        const { data, error } = await supabase.rpc('get_public_settings');
        if (error) throw error;
        if (data?.[0]) {
          // Use Machakos number as default
          setWhatsappNumber(data[0].whatsapp_machakos || data[0].whatsapp_tala);
        }
      } catch (error) {
        console.error('Error fetching WhatsApp number:', error);
      }
    };

    fetchWhatsAppNumber();
  }, []);

  const handleWhatsAppOrder = () => {
    if (!whatsappNumber || items.length === 0 || !paymentMethod) {
      if (!paymentMethod) {
        toast.error("Please select a payment method");
      }
      return;
    }

    const orderSummary = items.map(item => {
      const price = getItemPrice(item);
      const isWholesale = item.quantity >= 6;
      return `• ${item.quantity}x ${item.product.name} - ${formatKsh(price * item.quantity)}${isWholesale ? ' (Wholesale)' : ''}`;
    }).join('\n');

    const paymentMethodText = paymentMethod === "mpesa" ? "M-Pesa" : "Cash on Delivery";

    const message = `Hi! I'd like to place an order from Bliss Beauty & Cosmetics:

📦 ORDER DETAILS:
${orderSummary}

💰 Total: ${formatKsh(cartTotal)}
💳 Payment Method: ${paymentMethodText}

Please confirm availability and delivery details. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^\d]/g, '')}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    clearCart();
    toast.success("Order sent! We'll contact you shortly.");
  };

  return (
    <>
      <Helmet>
        <title>Shopping Cart | Bliss Beauty & Cosmetics</title>
        <meta name="description" content="Review your cart and place your order for beauty products from Bliss Beauty & Cosmetics." />
        <link rel="canonical" href="/cart" />
      </Helmet>

      <PremiumHeader />
      <main className="min-h-screen bg-background py-8">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-light text-primary mb-8">Shopping Cart</h1>

            {items.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
                <p className="text-lg text-muted-foreground mb-6">Your cart is empty</p>
                <Button onClick={() => window.location.href = '/shop'} size="lg" className="rounded-full">
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="grid gap-8 lg:grid-cols-3">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                  {items.map((item) => {
                    const price = getItemPrice(item);
                    const isWholesalePrice = item.quantity >= 6;
                    return (
                      <div key={item.product.id} className="flex gap-4 p-5 bg-white rounded-2xl shadow-sm border border-border/40 transition-all hover:shadow-md">
                        {item.product.image_url && item.product.image_url !== "/placeholder.svg" ? (
                          <img
                            src={item.product.image_url}
                            alt={item.product.name}
                            className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-xl"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-24 h-24 sm:w-28 sm:h-28 bg-secondary/30 rounded-xl flex items-center justify-center">
                            <span className="text-xs text-muted-foreground">No Image</span>
                          </div>
                        )}
                        <div className="flex-1 space-y-3">
                          <div>
                            <h3 className="font-medium text-primary text-lg">{item.product.name}</h3>
                            <p className="text-sm text-muted-foreground uppercase tracking-wide">{item.product.category}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <p className="text-xl font-semibold text-foreground">{formatKsh(price)}</p>
                            {isWholesalePrice && (
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                                Wholesale Price
                              </span>
                            )}
                          </div>
                          {!isWholesalePrice && item.quantity < 6 && (
                            <p className="text-xs text-muted-foreground">
                              Add {6 - item.quantity} more for wholesale price!
                            </p>
                          )}
                          <div className="flex items-center gap-3 mt-4">
                            <div className="flex items-center border border-border rounded-lg">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="h-9 w-9 p-0 hover:bg-accent"
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <Input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
                                className="w-16 text-center h-9 border-0"
                                min="1"
                              />
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="h-9 w-9 p-0 hover:bg-accent"
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFromCart(item.product.id)}
                              className="h-9 px-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border/40 h-fit space-y-6">
                  <h2 className="text-xl font-medium text-primary">Order Summary</h2>
                  
                  <Separator />

                  <div className="space-y-3">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span>{formatKsh(cartTotal)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Delivery</span>
                      <span className="text-green-600 font-medium">Free</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-xl font-semibold text-foreground">
                      <span>Total</span>
                      <span>{formatKsh(cartTotal)}</span>
                    </div>
                  </div>

                  <Separator />

                  {/* Payment Options */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Payment Method</h3>
                    <div className="space-y-2">
                      <button
                        onClick={() => setPaymentMethod("mpesa")}
                        className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                          paymentMethod === "mpesa" 
                            ? "border-primary bg-primary/5" 
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-green-700" />
                        </div>
                        <div className="text-left flex-1">
                          <p className="font-medium">M-Pesa</p>
                          <p className="text-xs text-muted-foreground">Pay via M-Pesa STK Push</p>
                        </div>
                      </button>
                      
                      {paymentMethod === "mpesa" && (
                        <div className="pl-4 pr-4 pb-2 space-y-2">
                          <label className="text-sm font-medium">M-Pesa Phone Number</label>
                          <Input
                            type="tel"
                            placeholder="07XX XXX XXX"
                            value={mpesaPhone}
                            onChange={(e) => setMpesaPhone(e.target.value)}
                            className="w-full"
                          />
                        </div>
                      )}
                      
                      <button
                        onClick={() => setPaymentMethod("delivery")}
                        className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                          paymentMethod === "delivery" 
                            ? "border-primary bg-primary/5" 
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <Banknote className="w-5 h-5 text-blue-700" />
                        </div>
                        <div className="text-left flex-1">
                          <p className="font-medium">Cash on Delivery</p>
                          <p className="text-xs text-muted-foreground">Pay when you receive</p>
                        </div>
                      </button>
                    </div>
                  </div>

                  {paymentMethod === "mpesa" ? (
                    <Button
                      onClick={async () => {
                        if (!mpesaPhone) {
                          toast.error("Please enter your M-Pesa phone number");
                          return;
                        }
                        
                        setIsProcessingPayment(true);
                        try {
                          const { data, error } = await supabase.functions.invoke('mpesa-stk-push', {
                            body: {
                              phoneNumber: mpesaPhone,
                              amount: cartTotal,
                              accountReference: 'BlissBeauty',
                              transactionDesc: 'Beauty Products Purchase'
                            }
                          });

                          if (error) throw error;
                          
                          if (data.success) {
                            toast.success("Payment request sent! Please check your phone to complete the payment.");
                            setTimeout(() => {
                              clearCart();
                              window.location.href = '/';
                            }, 3000);
                          } else {
                            toast.error(data.error || "Payment failed. Please try again.");
                          }
                        } catch (error: any) {
                          console.error('Payment error:', error);
                          toast.error("Payment failed. Please try again or use Cash on Delivery.");
                        } finally {
                          setIsProcessingPayment(false);
                        }
                      }}
                      disabled={!mpesaPhone || isProcessingPayment}
                      className="w-full h-12 text-base rounded-full bg-gradient-to-r from-green-600 to-green-700 hover:shadow-lg transition-all"
                    >
                      {isProcessingPayment ? (
                        <>Processing...</>
                      ) : (
                        <>
                          <CreditCard className="w-5 h-5 mr-2" />
                          Pay with M-Pesa
                        </>
                      )}
                    </Button>
                  ) : (
                    <Button
                      onClick={handleWhatsAppOrder}
                      disabled={!whatsappNumber || !paymentMethod}
                      className="w-full h-12 text-base rounded-full bg-gradient-to-r from-primary to-primary-muted hover:shadow-lg transition-all"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Place Order via WhatsApp
                    </Button>
                  )}

                  <p className="text-xs text-center text-muted-foreground">
                    Free delivery within Machakos. We'll contact you to confirm your order.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <PremiumFooter />
    </>
  );
};

export default Cart;
