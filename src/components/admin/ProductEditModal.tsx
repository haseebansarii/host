
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Save, Upload } from "lucide-react";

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

interface ProductEditModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
}

const ProductEditModal = ({ product, isOpen, onClose, onSave }: ProductEditModalProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    sale_price: '',
    on_sale: false,
    category: '',
    inventory_quantity: '',
    status: 'active',
    sizes: [] as string[],
    image_url: '',
    unlimited_stock: false
  });

  const availableSizes = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];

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
        image_url: product.image_url || '',
        unlimited_stock: product.inventory_quantity === -1
      });
    } else {
      // Reset form for new product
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
        image_url: '',
        unlimited_stock: false
      });
    }
  }, [product]);

  const handleSizeToggle = (size: string) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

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
        product_options: formData.sizes.length > 0 ? { sizes: formData.sizes } : {},
        image_url: formData.image_url || null,
        updated_at: new Date().toISOString()
      };

      if (product) {
        // Update existing product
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
        // Create new product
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? 'Edit Product or Service' : 'Add New Product or Service'}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Product Name *</label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Enter product name"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Category</label>
              <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Merch">Merch</SelectItem>
                  <SelectItem value="Events">Events</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Enter product description"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium">Price *</label>
              <Input
                type="number"
                step="1"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                placeholder="0"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Sale Price</label>
              <Input
                type="number"
                step="1"
                value={formData.sale_price}
                onChange={(e) => setFormData({...formData, sale_price: e.target.value})}
                placeholder="0"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Inventory</label>
              <Input
                type="number"
                value={formData.unlimited_stock ? '' : formData.inventory_quantity}
                onChange={(e) => setFormData({...formData, inventory_quantity: e.target.value})}
                placeholder="0"
                disabled={formData.unlimited_stock}
              />
              <div className="flex items-center space-x-2 mt-2">
                <Checkbox
                  id="unlimited_stock"
                  checked={formData.unlimited_stock}
                  onCheckedChange={(checked) => setFormData({...formData, unlimited_stock: checked as boolean})}
                />
                <label htmlFor="unlimited_stock" className="text-sm">Unlimited stock</label>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Status</label>
              <Select value={formData.status} onValueChange={(value) => setFormData({...formData, status: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2 pt-6">
              <Checkbox
                id="on_sale"
                checked={formData.on_sale}
                onCheckedChange={(checked) => setFormData({...formData, on_sale: checked as boolean})}
              />
              <label htmlFor="on_sale" className="text-sm font-medium">On Sale</label>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Product Image</label>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4 mr-2" />
                Upload Image
              </Button>
            </div>
            {formData.image_url && (
              <div className="mt-2">
                <img src={formData.image_url} alt="Product" className="w-20 h-20 object-cover rounded border" />
              </div>
            )}
          </div>

          <div>
            <label className="text-sm font-medium mb-3 block">Size Options (for apparel)</label>
            <div className="grid grid-cols-5 gap-2">
              {availableSizes.map((size) => (
                <div key={size} className="flex items-center space-x-2">
                  <Checkbox
                    id={size}
                    checked={formData.sizes.includes(size)}
                    onCheckedChange={() => handleSizeToggle(size)}
                  />
                  <label htmlFor={size} className="text-sm">{size}</label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              {product ? 'Update Product' : 'Create Product'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductEditModal;
