
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { useProductForm } from "@/hooks/useProductForm";
import ProductBasicInfo from "./ProductBasicInfo";
import ProductPricing from "./ProductPricing";
import ProductStatusSettings from "./ProductStatusSettings";
import ProductImageUpload from "./ProductImageUpload";
import ProductSizeOptions from "./ProductSizeOptions";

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
  const { formData, setFormData, handleSave } = useProductForm(product, onSave, onClose);

  const handleFormDataChange = (updates: Partial<typeof formData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleSizeToggle = (size: string) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const handleImagesUpload = (imageUrls: string[]) => {
    setFormData(prev => ({ ...prev, image_urls: imageUrls }));
  };

  const handleSizeInventoryChange = (size: string, quantity: number) => {
    setFormData(prev => ({
      ...prev,
      sizeInventory: {
        ...prev.sizeInventory,
        [size]: quantity
      }
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product ? 'Edit Product or Service' : 'Add New Product or Service'}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <ProductBasicInfo 
            formData={formData}
            onFormDataChange={handleFormDataChange}
          />

          <ProductPricing 
            formData={formData}
            onFormDataChange={handleFormDataChange}
          />

          <ProductStatusSettings 
            formData={formData}
            onFormDataChange={handleFormDataChange}
          />

          <ProductImageUpload 
            formData={formData} 
            onImagesUpload={handleImagesUpload}
          />

          <ProductSizeOptions 
            formData={formData}
            onSizeToggle={handleSizeToggle}
            onSizeInventoryChange={handleSizeInventoryChange}
          />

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
