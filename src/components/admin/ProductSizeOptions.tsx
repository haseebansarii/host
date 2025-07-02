
import { Checkbox } from "@/components/ui/checkbox";

interface FormData {
  sizes: string[];
}

interface ProductSizeOptionsProps {
  formData: FormData;
  onSizeToggle: (size: string) => void;
}

const ProductSizeOptions = ({ formData, onSizeToggle }: ProductSizeOptionsProps) => {
  const availableSizes = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];

  return (
    <div>
      <label className="text-sm font-medium mb-3 block">Size Options (for apparel)</label>
      <div className="grid grid-cols-5 gap-2">
        {availableSizes.map((size) => (
          <div key={size} className="flex items-center space-x-2">
            <Checkbox
              id={size}
              checked={formData.sizes.includes(size)}
              onCheckedChange={() => onSizeToggle(size)}
            />
            <label htmlFor={size} className="text-sm">{size}</label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSizeOptions;
