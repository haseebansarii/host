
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
    moveDayUp,
    moveDayDown,
    saveEvent,
    resetForm
  } = useEventForm();

  useEffect(() => {
    if (editingEvent && open) {
      // Load the editing event data into the form
      setFormData({
        title: editingEvent.title,
        startDate: editingEvent.start_date ? new Date(editingEvent.start_date) : null,
        endDate: editingEvent.end_date ? new Date(editingEvent.end_date) : null,
        maxRegistrations: editingEvent.max_registrations?.toString() || "",
        description: editingEvent.description || "",
        location: editingEvent.location || "",
        price: editingEvent.price?.toString() || "",
        currency: editingEvent.currency || "AUD",
        status: editingEvent.status || "eoi",
        formId: editingEvent.form_id || undefined,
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
            onMoveDayUp={moveDayUp}
            onMoveDayDown={moveDayDown}
          />

          <div className="flex justify-end space-x-4 pt-6 border-t">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button variant="outline" onClick={() => handleSave(false)}>
              Save Draft
            </Button>
            <Button 
              onClick={() => handleSave(true)}
              className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="mr-2"
              >
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                <polyline points="17,21 17,13 7,13 7,21"/>
                <polyline points="7,3 7,8 15,8"/>
              </svg>
              Save & Publish to Public Site
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EventFormDialog;
