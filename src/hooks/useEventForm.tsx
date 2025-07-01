
import { useState } from "react";
import { addDays, format } from "date-fns";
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
  price?: string;
  currency?: string;
  customFields?: Record<string, any>;
}

export interface Activity {
  id: number;
  title: string;
  description: string;
  startTime?: string;
  endTime?: string;
  imageUrl?: string;
  imageFile?: File;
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
  isSaved?: boolean;
}

export const useEventForm = () => {
  const [formData, setFormData] = useState<EventFormData>({
    title: "",
    startDate: null,
    endDate: null,
    maxRegistrations: "",
    description: "",
    location: "",
    price: "",
    currency: "AUD",
    customFields: {},
  });

  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  const [isPublished, setIsPublished] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Save event mutation - updated to handle both create and update
  const saveEventMutation = useMutation({
    mutationFn: async ({ eventData, publish, eventId }: { eventData: EventFormData; publish: boolean; eventId?: string }) => {
      // Upload images first
      const uploadedImages = await uploadEventImages();
      
      const eventPayload = {
        title: eventData.title,
        description: eventData.description,
        location: eventData.location,
        start_date: eventData.startDate?.toISOString().split('T')[0],
        end_date: eventData.endDate?.toISOString().split('T')[0],
        max_registrations: eventData.maxRegistrations ? parseInt(eventData.maxRegistrations) : null,
        price: eventData.price ? parseFloat(eventData.price) : null,
        currency: eventData.currency || 'AUD',
        status: publish ? 'published' : 'draft',
        custom_fields: eventData.customFields || {},
        event_type: 'paranormal_trip'
      };

      let event;
      
      if (eventId) {
        // Update existing event
        const { data, error } = await supabase
          .from('events')
          .update(eventPayload)
          .eq('id', eventId)
          .select()
          .single();

        if (error) throw error;
        event = data;

        // Delete existing itinerary data - fix the query issue
        const { data: itineraryIds } = await supabase
          .from('event_itineraries')
          .select('id')
          .eq('event_id', eventId);

        if (itineraryIds && itineraryIds.length > 0) {
          const ids = itineraryIds.map(item => item.id);
          await supabase
            .from('itinerary_items')
            .delete()
            .in('itinerary_id', ids);
        }

        await supabase
          .from('event_itineraries')
          .delete()
          .eq('event_id', eventId);
      } else {
        // Create new event
        const { data, error } = await supabase
          .from('events')
          .insert(eventPayload)
          .select()
          .single();

        if (error) throw error;
        event = data;
      }

      // Save itinerary data
      if (itinerary.length > 0) {
        const itineraryData = itinerary.map(day => ({
          event_id: event.id,
          day_number: day.dayNumber,
          title: day.title,
          date: day.date.toISOString().split('T')[0],
          description: day.activities.map(a => `${a.title}: ${a.description}`).join('\n')
        }));

        const { error: itineraryError } = await supabase
          .from('event_itineraries')
          .insert(itineraryData);

        if (itineraryError) throw itineraryError;

        // Save activities
        for (const day of itinerary) {
          if (day.activities.length > 0) {
            const { data: dayData } = await supabase
              .from('event_itineraries')
              .select('id')
              .eq('event_id', event.id)
              .eq('day_number', day.dayNumber)
              .single();

            if (dayData) {
              const activitiesData = day.activities.map(activity => ({
                itinerary_id: dayData.id,
                title: activity.title,
                description: activity.description,
                start_time: activity.startTime || null,
                end_time: activity.endTime || null,
                item_type: 'activity'
              }));

              const { error: activitiesError } = await supabase
                .from('itinerary_items')
                .insert(activitiesData);

              if (activitiesError) throw activitiesError;
            }
          }
        }
      }

      // Save uploaded images
      if (uploadedImages.length > 0) {
        // Delete existing images if updating
        if (eventId) {
          await supabase
            .from('event_images')
            .delete()
            .eq('event_id', eventId);
        }

        const imageData = uploadedImages.map((img, index) => ({
          event_id: event.id,
          image_url: img.url,
          image_name: img.name,
          sort_order: index
        }));

        const { error: imageError } = await supabase
          .from('event_images')
          .insert(imageData);

        if (imageError) throw imageError;
      }

      return event;
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['admin-events'] });
      queryClient.invalidateQueries({ queryKey: ['events-count'] });
      
      if (variables.publish) {
        setIsPublished(true);
        triggerGhostConfetti();
        
        toast({
          title: "Event Published! 👻",
          description: "Your paranormal event is now live on the public site.",
        });
      } else {
        toast({
          title: variables.eventId ? "Event Updated! 👻" : "Draft Saved! 👻",
          description: variables.eventId ? "Your event has been updated successfully." : "Your event draft has been saved successfully.",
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

  const uploadEventImages = async () => {
    const uploadedImages = [];
    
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

  const formatAustralianDate = (date: Date) => {
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                   day === 2 || day === 22 ? 'nd' : 
                   day === 3 || day === 23 ? 'rd' : 'th';
    return format(date, `d'${suffix}' MMMM, yyyy`);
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
      photos: [],
      isSaved: false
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

  const saveEvent = async (publish = false, eventId?: string): Promise<boolean> => {
    if (!formData.title.trim()) {
      toast({
        title: "Title Required",
        description: "Please enter a title for your event.",
        variant: "destructive",
      });
      return false;
    }

    try {
      await saveEventMutation.mutateAsync({ eventData: formData, publish, eventId });
      return true;
    } catch (error) {
      console.error('Save event error:', error);
      return false;
    }
  };

  const resetForm = () => {
    setFormData({ 
      title: "", 
      startDate: null, 
      endDate: null, 
      maxRegistrations: "",
      description: "",
      location: "",
      price: "",
      currency: "AUD",
      customFields: {},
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
    formatAustralianDate,
    isLoading: saveEventMutation.isPending
  };
};
