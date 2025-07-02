
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

interface FormData {
  price: string;
  sale_price: string;
  on_sale: boolean;
  inventory_quantity: string;
  unlimited_stock: boolean;
}

interface ProductPricingProps {
  formData: FormData;
  onFormDataChange: (updates: Partial<FormData>) => void;
}

const ProductPricing = ({ formData, onFormDataChange }: ProductPricingProps) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div>
        <label className="text-sm font-medium">Price *</label>
        <Input
          type="number"
          step="1"
          value={formData.price}
          onChange={(e) => onFormDataChange({ price: e.target.value })}
          placeholder="0"
        />
      </div>
      <div>
        <label className="text-sm font-medium">Sale Price</label>
        <Input
          type="number"
          step="1"
          value={formData.sale_price}
          onChange={(e) => onFormDataChange({ sale_price: e.target.value })}
          placeholder="0"
        />
      </div>
      <div>
        <label className="text-sm font-medium">Inventory</label>
        <Input
          type="number"
          value={formData.unlimited_stock ? '' : formData.inventory_quantity}
          onChange={(e) => onFormDataChange({ inventory_quantity: e.target.value })}
          placeholder="0"
          disabled={formData.unlimited_stock}
        />
        <div className="flex items-center space-x-2 mt-2">
          <Checkbox
            id="unlimited_stock"
            checked={formData.unlimited_stock}
            onCheckedChange={(checked) => onFormDataChange({ unlimited_stock: checked as boolean })}
          />
          <label htmlFor="unlimited_stock" className="text-sm">Unlimited stock</label>
        </div>
      </div>
    </div>
  );
};

export default ProductPricing;
