import { useState } from "react";
import { Activity, ItineraryDay } from "./useEventForm";

export const useDragAndDrop = (
  itinerary: ItineraryDay[],
  setItinerary: (itinerary: ItineraryDay[]) => void,
  removeActivity: (dayId: number, activityId: number) => void
) => {
  const [draggedItem, setDraggedItem] = useState<{ activity: Activity; dayId: number; sourceIndex: number } | null>(null);
  const [draggedDay, setDraggedDay] = useState<ItineraryDay | null>(null);
  const [dropIndicatorPosition, setDropIndicatorPosition] = useState<number | null>(null);

  const handleActivityDragStart = (e: React.DragEvent, activity: Activity) => {
    // Find the day this activity belongs to
    const day = itinerary.find(day => 
      day.activities.some(act => act.id === activity.id)
    );
    
    if (day) {
      const sourceIndex = day.activities.findIndex(act => act.id === activity.id);
      setDraggedItem({ activity, dayId: day.id, sourceIndex });
    }
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", "");
    
    // Add visual styling for dragging
    (e.target as HTMLElement).style.opacity = '0.5';
  };

  const handleActivityDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    
    // Show drop indicators
    const dropZones = document.querySelectorAll('.drop-zone-indicator');
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const y = e.clientY - rect.top;
    
    // Find the closest drop zone
    let closestIndex = 0;
    let closestDistance = Infinity;
    
    dropZones.forEach((zone, index) => {
      const zoneRect = zone.getBoundingClientRect();
      const distance = Math.abs(e.clientY - (zoneRect.top + zoneRect.height / 2));
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });
    
    // Show indicator at closest position
    dropZones.forEach((zone, index) => {
      (zone as HTMLElement).style.opacity = index === closestIndex ? '1' : '0';
    });
  };

  const handleActivityDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedItem) return;

    // Hide all drop indicators
    const dropZones = document.querySelectorAll('.drop-zone-indicator');
    dropZones.forEach(zone => {
      (zone as HTMLElement).style.opacity = '0';
    });

    // Find target position
    const dropZone = (e.target as HTMLElement).closest('[data-drop-index]');
    if (dropZone) {
      const targetIndex = parseInt(dropZone.getAttribute('data-drop-index') || '0');
      const sourceDay = itinerary.find(day => day.id === draggedItem.dayId);
      
      if (sourceDay) {
        // Reorder activities within the same day
        const newActivities = [...sourceDay.activities];
        const [removed] = newActivities.splice(draggedItem.sourceIndex, 1);
        const insertIndex = targetIndex > draggedItem.sourceIndex ? targetIndex - 1 : targetIndex;
        newActivities.splice(insertIndex, 0, removed);
        
        // Update the itinerary
        setItinerary(itinerary.map(day => 
          day.id === draggedItem.dayId 
            ? { ...day, activities: newActivities }
            : day
        ));
      }
    }

    // Reset drag state
    setDraggedItem(null);
    
    // Reset visual styling
    const draggedElements = document.querySelectorAll('[style*="opacity: 0.5"]');
    draggedElements.forEach(el => {
      (el as HTMLElement).style.opacity = '';
    });
  };

  const handleDayDragStart = (e: React.DragEvent, day: ItineraryDay) => {
    setDraggedDay(day);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", "");
    
    // Add visual feedback
    (e.currentTarget as HTMLElement).style.transform = 'rotate(2deg)';
  };

  const handleDayDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    
    // Add hover effect to potential drop target
    if (draggedDay) {
      (e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--primary))';
      (e.currentTarget as HTMLElement).style.borderWidth = '2px';
    }
  };

  const handleDayDrop = (e: React.DragEvent, targetDay: ItineraryDay) => {
    e.preventDefault();
    
    // Reset visual effects
    const allCards = document.querySelectorAll('[draggable="true"]');
    allCards.forEach(card => {
      (card as HTMLElement).style.transform = '';
      (card as HTMLElement).style.borderColor = '';
      (card as HTMLElement).style.borderWidth = '';
    });
    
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
