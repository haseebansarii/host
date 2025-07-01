
import { supabase } from "@/integrations/supabase/client";
import { ItineraryDay } from "@/types/eventForm";

export interface UploadedImage {
  url: string;
  name: string;
}

export const uploadEventImages = async (itinerary: ItineraryDay[]): Promise<UploadedImage[]> => {
  const uploadedImages: UploadedImage[] = [];
  
  for (const day of itinerary) {
    for (const photo of day.photos) {
      if (photo.file) {
        const fileName = `${Date.now()}-${photo.file.name}`;
        const { data, error } = await supabase.storage
          .from('event-images')
          .upload(fileName, photo.file);

        if (error) {
          console.error('Image upload error:', error);
          continue;
        }

        const { data: { publicUrl } } = supabase.storage
          .from('event-images')
          .getPublicUrl(fileName);

        uploadedImages.push({
          url: publicUrl,
          name: photo.name
        });
      }
    }
  }
  
  return uploadedImages;
};
