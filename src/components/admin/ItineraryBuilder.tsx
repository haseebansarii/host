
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
  onRemovePhoto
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
        {itinerary.map((day) => (
          <DayCard
            key={day.id}
            day={day}
            onAddActivity={onAddActivity}
            onUpdateActivity={onUpdateActivity}
            onRemoveActivity={onRemoveActivity}
            onRemoveDay={onRemoveDay}
            onAddPhoto={onAddPhoto}
            onRemovePhoto={onRemovePhoto}
            onActivityDragStart={handleActivityDragStart}
            onActivityDragOver={handleActivityDragOver}
            onActivityDrop={handleActivityDrop}
            onDayDragStart={handleDayDragStart}
            onDayDragOver={handleDayDragOver}
            onDayDrop={handleDayDrop}
          />
        ))}
        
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
