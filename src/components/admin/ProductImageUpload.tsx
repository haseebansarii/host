
import { Button } from "@/components/ui/button";
import { Upload, X } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface FormData {
  image_urls: string[];
}

interface ProductImageUploadProps {
  formData: FormData;
  onImagesUpload?: (imageUrls: string[]) => void;
}

const ProductImageUpload = ({ formData, onImagesUpload }: ProductImageUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    const uploadedUrls: string[] = [];
    
    try {
      for (const file of files) {
        // Check file type
        if (!file.type.startsWith('image/')) {
          toast({
            title: "Error",
            description: "Please select valid image files only.",
            variant: "destructive",
          });
          continue;
        }

        // Check file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          toast({
            title: "Error",
            description: "Each image must be less than 5MB.",
            variant: "destructive",
          });
          continue;
        }

        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('event-images')
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
          .from('event-images')
          .getPublicUrl(fileName);

        uploadedUrls.push(data.publicUrl);
      }

      if (uploadedUrls.length > 0 && onImagesUpload) {
        onImagesUpload([...formData.image_urls, ...uploadedUrls]);
        toast({
          title: "Success",
          description: `${uploadedUrls.length} image(s) uploaded successfully.`,
        });
      }
    } catch (error) {
      console.error('Error uploading images:', error);
      toast({
        title: "Error",
        description: "Failed to upload images.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = (indexToRemove: number) => {
    const updatedUrls = formData.image_urls.filter((_, index) => index !== indexToRemove);
    if (onImagesUpload) {
      onImagesUpload(updatedUrls);
    }
  };

  return (
    <div>
      <label className="text-sm font-medium">Product Images</label>
      <div className="flex items-center space-x-2 mb-2">
        <Button 
          variant="outline" 
          size="sm" 
          disabled={uploading}
          onClick={() => document.getElementById('image-upload')?.click()}
        >
          <Upload className="w-4 h-4 mr-2" />
          {uploading ? 'Uploading...' : 'Upload Images'}
        </Button>
        <input
          id="image-upload"
          type="file"
          accept="image/*"
          multiple
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>
      {formData.image_urls.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mt-3">
          {formData.image_urls.map((url, index) => (
            <div key={index} className="relative group">
              <img 
                src={url} 
                alt={`Product ${index + 1}`} 
                className="w-full aspect-square object-cover rounded border"
              />
              <Button
                variant="destructive"
                size="sm"
                className="absolute top-1 right-1 w-6 h-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => handleRemoveImage(index)}
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImageUpload;
