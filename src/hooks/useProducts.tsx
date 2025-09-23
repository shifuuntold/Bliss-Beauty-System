import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  image_url: string | null;
  price_tala_retail: number;
  price_tala_wholesale: number;
  price_machakos_retail: number;
  price_machakos_wholesale: number;
  is_deleted: boolean;
  is_out_of_stock?: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductFormData {
  name: string;
  category: string;
  subcategory?: string;
  image_url?: string;
  price_tala_retail: number;
  price_tala_wholesale: number;
  price_machakos_retail: number;
  price_machakos_wholesale: number;
  is_out_of_stock?: boolean;
}

export const useProducts = (limit = 100) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletedProducts, setDeletedProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_deleted', false)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast({ title: "Error", description: "Failed to load products", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const fetchDeletedProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_deleted', true)
        .order('updated_at', { ascending: false })
        .limit(10);

      if (error) throw error;
      setDeletedProducts(data || []);
    } catch (error) {
      console.error('Error fetching deleted products:', error);
    }
  };

  const addProduct = async (productData: ProductFormData) => {
    try {
      const { data, error } = await supabase
        .from('products')
        .insert([productData])
        .select()
        .single();

      if (error) throw error;
      
      setProducts(prev => [data, ...prev]);
      toast({ title: "Success", description: "Product added successfully" });
      return data;
    } catch (error) {
      console.error('Error adding product:', error);
      toast({ title: "Error", description: "Failed to add product", variant: "destructive" });
      throw error;
    }
  };

  const updateProduct = async (id: string, updates: Partial<ProductFormData>) => {
    try {
      const { data, error } = await supabase
        .from('products')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      
      setProducts(prev => prev.map(p => p.id === id ? data : p));
      toast({ title: "Success", description: "Product updated successfully" });
      return data;
    } catch (error) {
      console.error('Error updating product:', error);
      toast({ title: "Error", description: "Failed to update product", variant: "destructive" });
      throw error;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      const { error } = await supabase
        .from('products')
        .update({ is_deleted: true })
        .eq('id', id);

      if (error) throw error;
      
      setProducts(prev => prev.filter(p => p.id !== id));
      fetchDeletedProducts(); // Refresh deleted products list
      toast({ 
        title: "Product removed", 
        description: "Product has been moved to trash"
      });
    } catch (error) {
      console.error('Error deleting product:', error);
      toast({ title: "Error", description: "Failed to delete product", variant: "destructive" });
    }
  };

  const restoreProduct = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from('products')
        .update({ is_deleted: false })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      
      setProducts(prev => [data, ...prev]);
      setDeletedProducts(prev => prev.filter(p => p.id !== id));
      toast({ title: "Product restored", description: "Product has been restored successfully" });
    } catch (error) {
      console.error('Error restoring product:', error);
      toast({ title: "Error", description: "Failed to restore product", variant: "destructive" });
    }
  };

  const permanentlyDeleteProduct = async (id: string) => {
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      setDeletedProducts(prev => prev.filter(p => p.id !== id));
      toast({ title: "Product permanently deleted", description: "Product has been permanently removed" });
    } catch (error) {
      console.error('Error permanently deleting product:', error);
      toast({ title: "Error", description: "Failed to permanently delete product", variant: "destructive" });
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    deletedProducts,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
    restoreProduct,
    permanentlyDeleteProduct,
    fetchDeletedProducts,
    refetch: fetchProducts
  };
};