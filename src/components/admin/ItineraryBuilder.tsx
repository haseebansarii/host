
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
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
  onMoveDayUp: (dayId: number) => void;
  onMoveDayDown: (dayId: number) => void;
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
  onMoveDayUp,
  onMoveDayDown
}: ItineraryBuilderProps) => {
  const {
    handleActivityDragStart,
    handleActivityDragOver,
    handleActivityDrop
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
          <DayCard
            key={day.id}
            day={day}
            dayIndex={index}
            totalDays={itinerary.length}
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
            onMoveDayUp={() => onMoveDayUp(day.id)}
            onMoveDayDown={() => onMoveDayDown(day.id)}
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
        ))}
        
        {itinerary.length > 0 && (
          <div className="flex justify-center pt-4">
            <Button 
              onClick={onAddDay} 
              variant="outline"
              className="w-full border-[#403514] text-[#403514] hover:bg-[#403514]/10 hover:text-[#E7B008] group"
            >
              <Plus className="w-4 h-4 mr-2 text-[#403514] group-hover:text-[#E7B008]" />
              Add Day
            </Button>
          </div>
        )}
        
        {itinerary.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No days added yet. Click "Add Day" to start building your itinerary.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItineraryBuilder;
