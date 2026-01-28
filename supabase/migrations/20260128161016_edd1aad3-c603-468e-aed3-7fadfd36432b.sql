-- Add new simplified price columns
ALTER TABLE public.products 
ADD COLUMN IF NOT EXISTS price_retail numeric NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS price_wholesale numeric NOT NULL DEFAULT 0;

-- Migrate data: use Tala prices as the base (per business rule)
UPDATE public.products 
SET price_retail = price_tala_retail,
    price_wholesale = price_tala_wholesale;

-- Drop old shop-specific price columns
ALTER TABLE public.products 
DROP COLUMN IF EXISTS price_tala_retail,
DROP COLUMN IF EXISTS price_tala_wholesale,
DROP COLUMN IF EXISTS price_machakos_retail,
DROP COLUMN IF EXISTS price_machakos_wholesale;