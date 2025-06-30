
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useEventForm } from "@/hooks/useEventForm";
import EventBasicInfo from "./EventBasicInfo";
import ItineraryBuilder from "./ItineraryBuilder";
import { useEffect } from "react";

interface EventFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingEvent?: any;
}

const EventFormDialog = ({ open, onOpenChange, editingEvent }: EventFormDialogProps) => {
  const {
    formData,
    setFormData,
    itinerary,
    setItinerary,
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
    isLoading
  } = useEventForm();

  useEffect(() => {
    if (editingEvent && open) {
      // Load the editing event data into the form
      setFormData({
        title: editingEvent.title || '',
        startDate: editingEvent.start_date ? new Date(editingEvent.start_date) : null,
        endDate: editingEvent.end_date ? new Date(editingEvent.end_date) : null,
        maxRegistrations: editingEvent.max_registrations?.toString() || '',
        description: editingEvent.description || '',
        location: editingEvent.location || '',
        price: editingEvent.price?.toString() || '',
        currency: editingEvent.currency || 'AUD',
      });
      setItinerary(editingEvent.itinerary || []);
    }
  }, [editingEvent, open, setFormData, setItinerary]);

  const handleSave = (publish = false) => {
    saveEvent(publish);
    onOpenChange(false);
    resetForm();
  };

  const handleClose = () => {
    onOpenChange(false);
    resetForm();
  };

  const handlePublish = () => {
    handleSave(true);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {editingEvent ? 'Edit Event' : 'Create New Event'}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <EventBasicInfo
            formData={formData}
            setFormData={setFormData}
            handleDateSelect={handleDateSelect}
          />

          <ItineraryBuilder
            itinerary={itinerary}
            setItinerary={setItinerary}
            onAddDay={addDay}
            onAddActivity={addActivity}
            onUpdateActivity={updateActivity}
            onRemoveActivity={removeActivity}
            onRemoveDay={removeDay}
            onAddPhoto={addPhoto}
            onRemovePhoto={removePhoto}
            onPublish={handlePublish}
          />

          <div className="flex justify-end space-x-4 pt-6 border-t">
            <Button variant="outline" onClick={handleClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button 
              variant="outline" 
              onClick={() => handleSave(false)}
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save Draft'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EventFormDialog;
