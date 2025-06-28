
import { useState } from "react";
import { addDays } from "date-fns";
import { useToast } from "@/hooks/use-toast";

export interface EventFormData {
  title: string;
  startDate: Date | null;
  endDate: Date | null;
  maxRegistrations: string;
}

export interface Activity {
  id: number;
  title: string;
  description: string;
}

export interface Photo {
  id: number;
  url: string;
  name: string;
}

export interface ItineraryDay {
  id: number;
  dayNumber: number;
  date: Date;
  activities: Activity[];
  photos: Photo[];
}

export const useEventForm = () => {
  const [formData, setFormData] = useState<EventFormData>({
    title: "",
    startDate: null,
    endDate: null,
    maxRegistrations: "",
  });

  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  const [isPublished, setIsPublished] = useState(false);
  const { toast } = useToast();

  const handleDateSelect = (date: Date | undefined, field: 'startDate' | 'endDate') => {
    if (field === 'startDate' && date) {
      setFormData(prev => ({
        ...prev,
        startDate: date,
        endDate: prev.endDate ? prev.endDate : addDays(date, 4)
      }));
    } else if (field === 'endDate' && date) {
      setFormData(prev => ({
        ...prev,
        endDate: date
      }));
    }
  };

  const addDay = () => {
    const newDay: ItineraryDay = {
      id: Date.now(),
      dayNumber: itinerary.length + 1,
      date: formData.startDate ? addDays(formData.startDate, itinerary.length) : new Date(),
      activities: [],
      photos: []
    };
    setItinerary([...itinerary, newDay]);
  };

  const addActivity = (dayId: number) => {
    const newActivity: Activity = {
      id: Date.now(),
      title: "",
      description: ""
    };

    setItinerary(itinerary.map(day => 
      day.id === dayId 
        ? { ...day, activities: [...day.activities, newActivity] }
        : day
    ));
  };

  const updateActivity = (dayId: number, activityId: number, updates: Partial<Activity>) => {
    setItinerary(itinerary.map(day => 
      day.id === dayId 
        ? {
            ...day,
            activities: day.activities.map(activity =>
              activity.id === activityId ? { ...activity, ...updates } : activity
            )
          }
        : day
    ));
  };

  const removeActivity = (dayId: number, activityId: number) => {
    setItinerary(itinerary.map(day => 
      day.id === dayId
        ? { ...day, activities: day.activities.filter(activity => activity.id !== activityId) }
        : day
    ));
  };

  const removeDay = (dayId: number) => {
    const updatedItinerary = itinerary.filter(day => day.id !== dayId);
    const renumberedItinerary = updatedItinerary.map((day, index) => ({
      ...day,
      dayNumber: index + 1
    }));
    setItinerary(renumberedItinerary);
  };

  const addPhoto = (dayId: number) => {
    const newPhoto: Photo = {
      id: Date.now(),
      url: "/placeholder.svg",
      name: "Day photo"
    };

    setItinerary(itinerary.map(day => 
      day.id === dayId 
        ? { ...day, photos: [...day.photos, newPhoto] }
        : day
    ));
  };

  const removePhoto = (dayId: number, photoId: number) => {
    setItinerary(itinerary.map(day => 
      day.id === dayId
        ? { ...day, photos: day.photos.filter(photo => photo.id !== photoId) }
        : day
    ));
  };

  const saveEvent = (publish = false) => {
    console.log("Saving event:", { formData, itinerary, published: publish });
    
    if (publish) {
      setIsPublished(true);
      console.log("Event published to public site");
      
      // Ghost confetti animation
      const confettiCount = 50;
      
      for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = '👻';
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.fontSize = Math.random() * 20 + 15 + 'px';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
          confetti.remove();
        }, 5000);
      }
      
      if (!document.querySelector('#ghost-confetti-style')) {
        const style = document.createElement('style');
        style.id = 'ghost-confetti-style';
        style.textContent = `
          @keyframes fall {
            from {
              transform: translateY(-20px) rotate(0deg);
              opacity: 1;
            }
            to {
              transform: translateY(100vh) rotate(360deg);
              opacity: 0;
            }
          }
        `;
        document.head.appendChild(style);
      }
      
      toast({
        title: "Event Published! 👻",
        description: "Your paranormal event is now live on the public site.",
      });
    } else {
      toast({
        title: "Draft Saved! 👻",
        description: "Your event draft has been saved successfully.",
      });
    }
  };

  const resetForm = () => {
    setFormData({ title: "", startDate: null, endDate: null, maxRegistrations: "" });
    setItinerary([]);
    setIsPublished(false);
  };

  return {
    formData,
    setFormData,
    itinerary,
    setItinerary,
    isPublished,
    handleDateSelect,
    addDay,
    addActivity,
    updateActivity,
    removeActivity,
    removeDay,
    addPhoto,
    removePhoto,
    saveEvent,
    resetForm
  };
};
