import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { EventFormData } from "@/hooks/useEventForm";
import LocationAutocomplete from "./LocationAutocomplete";
import EventStatusSelector, { EventStatus } from "./EventStatusSelector";
import CustomDatePicker from "@/components/ui/date-picker";

interface EventBasicInfoProps {
  formData: EventFormData;
  setFormData: (data: EventFormData) => void;
  handleDateSelect: (date: Date | undefined, field: 'startDate' | 'endDate') => void;
}

const EventBasicInfo = ({ formData, setFormData, handleDateSelect }: EventBasicInfoProps) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Event Details</h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="title">Event Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter event title"
            className="mt-1"
          />
        </div>
        
        <div>
          <Label htmlFor="location">Location</Label>
          <LocationAutocomplete
            value={formData.location || ""}
            onChange={(value) => setFormData({ ...formData, location: value })}
            placeholder="Enter event location"
            className="mt-1"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description || ""}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Enter event description"
          className="mt-1"
          rows={4}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="startDate">Start Date</Label>
          <CustomDatePicker
            id="startDate"
            selected={formData.startDate}
            onChange={(date) => handleDateSelect(date, 'startDate')}
            placeholder="Select start date"
            className="mt-1"
          />
        </div>
        
        <div>
          <Label htmlFor="endDate">End Date</Label>
          <CustomDatePicker
            id="endDate"
            selected={formData.endDate}
            onChange={(date) => handleDateSelect(date, 'endDate')}
            placeholder="Select end date"
            openToDate={formData.startDate || undefined}
            className="mt-1"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="maxRegistrations">Max Registrations</Label>
          <Input
            id="maxRegistrations"
            type="number"
            value={formData.maxRegistrations}
            onChange={(e) => setFormData({ ...formData, maxRegistrations: e.target.value })}
            placeholder="e.g., 20"
            className="mt-1"
          />
        </div>
        
        <div>
          <EventStatusSelector
            value={(formData.status as EventStatus) || 'eoi'}
            onChange={(status) => setFormData({ ...formData, status })}
          />
        </div>
      </div>
    </div>
  );
};

export default EventBasicInfo;