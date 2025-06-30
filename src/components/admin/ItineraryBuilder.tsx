
import { Button } from "@/components/ui/button";
import { Plus, Send } from "lucide-react";
import { ItineraryDay } from "@/hooks/useEventForm";
import { useDragAndDrop } from "@/hooks/useDragAndDrop";
import DayCard from "./DayCard";

interface ItineraryBuilderProps {
  itinerary: ItineraryDay[];
  setItinerary: (itinerary: ItineraryDay[]) => void;
  onAddDay: () => void;
  onAddActivity: (dayId: number) => void;
  onUpdateActivity: (dayId: number, activityId: number, updates: any) => void;
  onRemoveActivity: (dayId: number, activityId: number) => void;
  onRemoveDay: (dayId: number) => void;
  onAddPhoto: (dayId: number) => void;
  onRemovePhoto: (dayId: number, photoId: number) => void;
  onPublish: () => void;
}

const ItineraryBuilder = ({
  itinerary,
  setItinerary,
  onAddDay,
  onAddActivity,
  onUpdateActivity,
  onRemoveActivity,
  onRemoveDay,
  onAddPhoto,
  onRemovePhoto,
  onPublish
}: ItineraryBuilderProps) => {
  const {
    handleActivityDragStart,
    handleActivityDragOver,
    handleActivityDrop,
    handleDayDragStart,
    handleDayDragOver,
    handleDayDrop
  } = useDragAndDrop(itinerary, setItinerary, onRemoveActivity);

  return (
    <div className="border-t pt-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold">Itinerary Builder</h3>
        <Button onClick={onAddDay} variant="outline">
          <Plus className="w-4 h-4 mr-2" />
          Add Day
        </Button>
      </div>

      <div className="space-y-6">
        {itinerary.map((day, index) => (
          <div key={day.id} className="space-y-4">
            <DayCard
              day={day}
              onUpdate={(updates) => {
                setItinerary(itinerary.map(d => 
                  d.id === day.id ? { ...d, ...updates } : d
                ));
              }}
              onRemove={() => onRemoveDay(day.id)}
              onAddActivity={() => onAddActivity(day.id)}
              onUpdateActivity={(activityId, updates) => onUpdateActivity(day.id, activityId, updates)}
              onRemoveActivity={(activityId) => onRemoveActivity(day.id, activityId)}
              onDragStart={handleActivityDragStart}
              onDragOver={handleActivityDragOver}
              onDrop={handleActivityDrop}
              onPhotoUpload={(files) => {
                // Handle photo upload for this specific day
                const updatedPhotos = files.map((file, index) => ({
                  id: Date.now() + index,
                  url: URL.createObjectURL(file),
                  preview: URL.createObjectURL(file),
                  name: file.name,
                  file: file
                }));
                
                setItinerary(itinerary.map(d => 
                  d.id === day.id 
                    ? { ...d, photos: [...(d.photos || []), ...updatedPhotos] }
                    : d
                ));
              }}
            />
            
            {/* Add Day button after each day, except the last one gets it below */}
            {index === itinerary.length - 1 && (
              <div className="flex justify-center pt-4">
                <Button onClick={onAddDay} variant="outline" className="w-full max-w-md">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Next Day
                </Button>
              </div>
            )}
          </div>
        ))}
        
        {itinerary.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No days added yet. Click "Add Day" to start building your itinerary.</p>
          </div>
        )}

        {/* Publish Button with custom styling */}
        {itinerary.length > 0 && (
          <div className="flex justify-center pt-8 border-t">
            <Button 
              onClick={onPublish}
              className="bg-[#403514] hover:bg-[#524420] text-[#E7B008] px-8 py-3 text-lg font-semibold"
            >
              <Send className="w-5 h-5 mr-2" />
              Save & Publish to Public Site
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItineraryBuilder;
