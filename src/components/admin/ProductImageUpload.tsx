
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

interface FormData {
  image_url: string;
}

interface ProductImageUploadProps {
  formData: FormData;
}

const ProductImageUpload = ({ formData }: ProductImageUploadProps) => {
  return (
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
  );
};

export default ProductImageUpload;
