
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Camera, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface PhotoUploadProps {
  onPhotoUpload: (url: string, name: string) => void;
  onCancel?: () => void;
}

const PhotoUpload = ({ onPhotoUpload, onCancel }: PhotoUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/heic'];
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Invalid file type",
        description: "Please upload a JPG, PNG, or HEIC image.",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 5MB.",
        variant: "destructive",
      });
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    setUploading(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `event-photos/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('event-images')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('event-images')
        .getPublicUrl(filePath);

      onPhotoUpload(publicUrl, file.name);
      
      toast({
        title: "Photo uploaded successfully",
        description: "Your photo has been added to the comment.",
      });
    } catch (error) {
      console.error('Error uploading photo:', error);
      toast({
        title: "Upload failed",
        description: "There was an error uploading your photo. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="border border-dashed border-border rounded-lg p-4">
      {preview ? (
        <div className="space-y-3">
          <div className="relative">
            <img 
              src={preview} 
              alt="Preview" 
              className="w-full h-40 object-cover rounded-lg"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setPreview(null);
                onCancel?.();
              }}
              className="absolute top-2 right-2 p-1 h-auto bg-black/50 hover:bg-black/70 text-white"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          {uploading && (
            <p className="text-sm text-muted-foreground text-center">Uploading...</p>
          )}
        </div>
      ) : (
        <div className="text-center">
          <Camera className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm text-muted-foreground mb-3">
            Upload a photo to share with the community
          </p>
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.heic"
            onChange={handleFileSelect}
            className="hidden"
            id="photo-upload"
            disabled={uploading}
          />
          <div className="flex gap-2 justify-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById('photo-upload')?.click()}
              disabled={uploading}
            >
              <Camera className="w-4 h-4 mr-2" />
              Choose Photo
            </Button>
            {onCancel && (
              <Button variant="ghost" size="sm" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Supports JPG, PNG, HEIC (max 5MB)
          </p>
        </div>
      )}
    </div>
  );
};

export default PhotoUpload;
