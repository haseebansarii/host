
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

interface FormData {
  status: string;
  on_sale: boolean;
}

interface ProductStatusSettingsProps {
  formData: FormData;
  onFormDataChange: (updates: Partial<FormData>) => void;
}

const ProductStatusSettings = ({ formData, onFormDataChange }: ProductStatusSettingsProps) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="text-sm font-medium">Status</label>
        <Select value={formData.status} onValueChange={(value) => onFormDataChange({ status: value })}>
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
          onCheckedChange={(checked) => onFormDataChange({ on_sale: checked as boolean })}
        />
        <label htmlFor="on_sale" className="text-sm font-medium">On Sale</label>
      </div>
    </div>
  );
};

export default ProductStatusSettings;
