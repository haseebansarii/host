
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useEventForm } from "@/hooks/useEventForm";
import EventBasicInfo from "./EventBasicInfo";
import ItineraryBuilder from "./ItineraryBuilder";

interface EventFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const EventFormDialog = ({ open, onOpenChange }: EventFormDialogProps) => {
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

  const handleSave = (publish = false) => {
    saveEvent(publish);
    onOpenChange(false);
    resetForm();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Event</DialogTitle>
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
            <Button variant="outline" onClick={() => onOpenChange(false)}>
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
