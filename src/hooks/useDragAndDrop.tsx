import { useState } from "react";
import { Activity, ItineraryDay } from "@/types/eventForm";

export const useDragAndDrop = (
  itinerary: ItineraryDay[],
  setItinerary: (itinerary: ItineraryDay[]) => void,
  removeActivity: (dayId: number, activityId: number) => void
) => {
  const [draggedItem, setDraggedItem] = useState<{ activity: Activity; dayId: number } | null>(null);
  const [draggedDay, setDraggedDay] = useState<ItineraryDay | null>(null);

  const handleActivityDragStart = (e: React.DragEvent, activity: Activity) => {
    // Find the day this activity belongs to
    const dayId = itinerary.find(day => 
      day.activities.some(act => act.id === activity.id)
    )?.id;
    
    if (dayId) {
      setDraggedItem({ activity, dayId });
    }
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", "");
  };

  const handleActivityDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleActivityDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedItem) return;

    // For now, we'll keep activities in the same day
    // More complex cross-day dragging can be implemented later
    setDraggedItem(null);
  };

  const handleDayDragStart = (e: React.DragEvent, day: ItineraryDay) => {
    setDraggedDay(day);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDayDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDayDrop = (e: React.DragEvent, targetDay: ItineraryDay) => {
    e.preventDefault();
    if (!draggedDay || draggedDay.id === targetDay.id) {
      setDraggedDay(null);
      return;
    }

    const draggedIndex = itinerary.findIndex(day => day.id === draggedDay.id);
    const targetIndex = itinerary.findIndex(day => day.id === targetDay.id);

    const newItinerary = [...itinerary];
    const [removed] = newItinerary.splice(draggedIndex, 1);
    newItinerary.splice(targetIndex, 0, removed);

    const renumberedItinerary = newItinerary.map((day, index) => ({
      ...day,
      dayNumber: index + 1
    }));

    setItinerary(renumberedItinerary);
    setDraggedDay(null);
  };

  return {
    handleActivityDragStart,
    handleActivityDragOver,
    handleActivityDrop,
    handleDayDragStart,
    handleDayDragOver,
    handleDayDrop
  };
};
