
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  sale_price: number | null;
  on_sale: boolean;
  category: string | null;
  inventory_quantity: number;
  status: string;
  product_options: any;
  image_url: string | null;
}

interface FormData {
  name: string;
  description: string;
  price: string;
  sale_price: string;
  on_sale: boolean;
  category: string;
  inventory_quantity: string;
  status: string;
  sizes: string[];
  image_urls: string[];
  unlimited_stock: boolean;
  sizeInventory: { [key: string]: number };
}

export const useProductForm = (product: Product | null, onSave: () => void, onClose: () => void) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    description: '',
    price: '',
    sale_price: '',
    on_sale: false,
    category: '',
    inventory_quantity: '',
    status: 'active',
    sizes: [],
    image_urls: [],
    unlimited_stock: false,
    sizeInventory: {}
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description || '',
        price: product.price.toString(),
        sale_price: product.sale_price?.toString() || '',
        on_sale: product.on_sale,
        category: product.category || '',
        inventory_quantity: product.inventory_quantity.toString(),
        status: product.status,
        sizes: product.product_options?.sizes || [],
        image_urls: product.image_url ? [product.image_url] : [],
        unlimited_stock: product.inventory_quantity === -1,
        sizeInventory: product.product_options?.sizeInventory || {}
      });
    } else {
      setFormData({
        name: '',
        description: '',
        price: '',
        sale_price: '',
        on_sale: false,
        category: '',
        inventory_quantity: '',
        status: 'active',
        sizes: [],
        image_urls: [],
        unlimited_stock: false,
        sizeInventory: {}
      });
    }
  }, [product]);

  const handleSave = async () => {
    if (!formData.name || !formData.price) {
      toast({
        title: "Error",
        description: "Name and price are required.",
        variant: "destructive",
      });
      return;
    }

    try {
      const productData = {
        name: formData.name,
        description: formData.description || null,
        price: parseFloat(formData.price),
        sale_price: formData.sale_price ? parseFloat(formData.sale_price) : null,
        on_sale: formData.on_sale,
        category: formData.category || null,
        inventory_quantity: formData.unlimited_stock ? -1 : (parseInt(formData.inventory_quantity) || 0),
        status: formData.status,
        product_options: {
          sizes: formData.sizes,
          sizeInventory: formData.sizeInventory
        },
        image_url: formData.image_urls.length > 0 ? formData.image_urls[0] : null,
        updated_at: new Date().toISOString()
      };

      if (product) {
        const { error } = await supabase
          .from('products')
          .update(productData)
          .eq('id', product.id);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Product updated successfully.",
        });
      } else {
        const { error } = await supabase
          .from('products')
          .insert(productData);

        if (error) throw error;

        toast({
          title: "Success",
          description: "Product created successfully.",
        });
      }

      onSave();
      onClose();
    } catch (error) {
      console.error('Error saving product:', error);
      toast({
        title: "Error",
        description: "Failed to save product.",
        variant: "destructive",
      });
    }
  };

  return {
    formData,
    setFormData,
    handleSave
  };
};
