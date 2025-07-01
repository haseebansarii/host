
import { useState } from "react";
import { addDays } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EventFormData, ItineraryDay, Activity, Photo } from "@/types/eventForm";
import { 
  formatAustralianDate, 
  createNewDay, 
  createNewActivity, 
  createNewPhoto, 
  renumberItinerary 
} from "@/utils/eventFormUtils";
import { uploadEventImages } from "@/utils/imageUpload";
import { triggerGhostConfetti } from "@/utils/ghostConfetti";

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
      const uploadedImages = await uploadEventImages(itinerary);
      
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
    const newDay = createNewDay(itinerary, formData.startDate);
    setItinerary([...itinerary, newDay]);
  };

  const addActivity = (dayId: number) => {
    const newActivity = createNewActivity();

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
    const renumberedItinerary = renumberItinerary(updatedItinerary);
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
          const newPhoto = createNewPhoto(file, index);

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
