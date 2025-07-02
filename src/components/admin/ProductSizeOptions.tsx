
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";

interface FormData {
  sizes: string[];
  sizeInventory: { [key: string]: number };
}

interface ProductSizeOptionsProps {
  formData: FormData;
  onSizeToggle: (size: string) => void;
  onSizeInventoryChange: (size: string, quantity: number) => void;
}

const ProductSizeOptions = ({ formData, onSizeToggle, onSizeInventoryChange }: ProductSizeOptionsProps) => {
  const availableSizes = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];

  return (
    <div>
      <label className="text-sm font-medium mb-3 block">Size Options (for apparel)</label>
      <div className="grid grid-cols-1 gap-3">
        {availableSizes.map((size) => (
          <div key={size} className="flex items-center space-x-3 p-2 border rounded">
            <Checkbox
              id={size}
              checked={formData.sizes.includes(size)}
              onCheckedChange={() => onSizeToggle(size)}
            />
            <label htmlFor={size} className="text-sm font-medium w-8">{size}</label>
            {formData.sizes.includes(size) && (
              <div className="flex items-center space-x-2 flex-1">
                <span className="text-sm text-muted-foreground">Qty:</span>
                <Input
                  type="number"
                  min="0"
                  value={formData.sizeInventory[size] || 0}
                  onChange={(e) => onSizeInventoryChange(size, parseInt(e.target.value) || 0)}
                  className="w-20 h-8"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSizeOptions;
