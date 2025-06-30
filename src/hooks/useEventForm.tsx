import { useState } from "react";
import { addDays } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export interface EventFormData {
  title: string;
  startDate: Date | null;
  endDate: Date | null;
  maxRegistrations: string;
  description?: string;
  location?: string;
}

export interface Activity {
  id: number;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
}

export interface Photo {
  id: number;
  url: string;
  preview: string;
  name: string;
  file?: File;
}

export interface ItineraryDay {
  id: number;
  dayNumber: number;
  title: string;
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
    description: "",
    location: "",
  });

  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  const [isPublished, setIsPublished] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Save event mutation
  const saveEventMutation = useMutation({
    mutationFn: async ({ eventData, publish }: { eventData: EventFormData; publish: boolean }) => {
      const { data, error } = await supabase
        .from('events')
        .insert({
          title: eventData.title,
          description: eventData.description,
          location: eventData.location,
          start_date: eventData.startDate?.toISOString().split('T')[0],
          end_date: eventData.endDate?.toISOString().split('T')[0],
          event_type: 'paranormal_trip'
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['admin-events'] });
      queryClient.invalidateQueries({ queryKey: ['events-count'] });
      
      if (variables.publish) {
        setIsPublished(true);
        // Ghost confetti animation
        triggerGhostConfetti();
        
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
    },
    onError: (error) => {
      console.error('Save error:', error);
      toast({
        title: "Error",
        description: "Failed to save the event. Please try again.",
        variant: "destructive",
      });
    }
  });

  const triggerGhostConfetti = () => {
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
  };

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
      title: "",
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
      description: "",
      startTime: "",
      endTime: ""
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
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    
    input.onchange = (e) => {
      const files = (e.target as HTMLInputElement).files;
      if (files) {
        const day = itinerary.find(d => d.id === dayId);
        if (day && day.photos.length + files.length > 20) {
          toast({
            title: "Photo limit reached",
            description: "Maximum 20 photos allowed per event.",
            variant: "destructive",
          });
          return;
        }

        Array.from(files).forEach((file, index) => {
          const newPhoto: Photo = {
            id: Date.now() + index,
            url: URL.createObjectURL(file),
            preview: URL.createObjectURL(file),
            name: file.name,
            file: file
          };

          setItinerary(itinerary.map(day => 
            day.id === dayId 
              ? { ...day, photos: [...day.photos, newPhoto] }
              : day
          ));
        });
      }
    };
    
    input.click();
  };

  const removePhoto = (dayId: number, photoId: number) => {
    setItinerary(itinerary.map(day => 
      day.id === dayId
        ? { ...day, photos: day.photos.filter(photo => photo.id !== photoId) }
        : day
    ));
  };

  const saveEvent = (publish = false) => {
    if (!formData.title.trim()) {
      toast({
        title: "Title Required",
        description: "Please enter a title for your event.",
        variant: "destructive",
      });
      return;
    }

    saveEventMutation.mutate({ eventData: formData, publish });
  };

  const resetForm = () => {
    setFormData({ 
      title: "", 
      startDate: null, 
      endDate: null, 
      maxRegistrations: "",
      description: "",
      location: "",
    });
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
    resetForm,
    isLoading: saveEventMutation.isPending
  };
};
