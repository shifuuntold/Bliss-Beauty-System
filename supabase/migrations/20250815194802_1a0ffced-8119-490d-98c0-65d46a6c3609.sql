-- Add separate WhatsApp numbers for each location
ALTER TABLE public.app_settings 
DROP COLUMN IF EXISTS whatsapp_number,
ADD COLUMN whatsapp_machakos text,
ADD COLUMN whatsapp_tala text;