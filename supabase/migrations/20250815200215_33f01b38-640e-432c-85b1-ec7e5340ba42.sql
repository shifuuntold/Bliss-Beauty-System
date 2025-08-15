-- Update the get_public_settings function to return the correct columns
DROP FUNCTION IF EXISTS public.get_public_settings();

CREATE OR REPLACE FUNCTION public.get_public_settings()
RETURNS TABLE(
  admin_email text,
  whatsapp_machakos text, 
  whatsapp_tala text
)
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO ''
AS $function$
  SELECT admin_email, whatsapp_machakos, whatsapp_tala 
  FROM public.app_settings 
  LIMIT 1;
$function$;