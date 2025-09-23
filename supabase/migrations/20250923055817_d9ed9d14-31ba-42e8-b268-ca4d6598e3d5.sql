-- Add is_out_of_stock column to products table
ALTER TABLE public.products 
ADD COLUMN is_out_of_stock boolean NOT NULL DEFAULT false;