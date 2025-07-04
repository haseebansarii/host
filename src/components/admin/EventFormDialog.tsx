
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
    resetForm
  } = useEventForm();

  useEffect(() => {
    if (editingEvent && open) {
      // Load the editing event data into the form
      setFormData({
        title: editingEvent.title,
        startDate: editingEvent.startDate ? new Date(editingEvent.startDate) : null,
        endDate: editingEvent.endDate ? new Date(editingEvent.endDate) : null,
        maxRegistrations: editingEvent.maxRegistrations,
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
          />

          <div className="flex justify-end space-x-4 pt-6 border-t">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button variant="outline" onClick={() => handleSave(false)}>
              Save Draft
            </Button>
            <Button onClick={() => handleSave(true)}>
              Save & Publish to Public Site
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EventFormDialog;
