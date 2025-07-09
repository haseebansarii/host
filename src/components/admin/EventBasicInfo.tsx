import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { EventFormData } from "@/hooks/useEventForm";
import LocationAutocomplete from "./LocationAutocomplete";
import EventStatusSelector, { EventStatus } from "./EventStatusSelector";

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
          <Input
            id="startDate"
            type="date"
            value={formData.startDate ? formData.startDate.toISOString().split('T')[0] : ""}
            onChange={(e) => handleDateSelect(e.target.value ? new Date(e.target.value) : undefined, 'startDate')}
            className="mt-1"
          />
        </div>
        
        <div>
          <Label htmlFor="endDate">End Date</Label>
          <Input
            id="endDate"
            type="date"
            value={formData.endDate ? formData.endDate.toISOString().split('T')[0] : ""}
            onChange={(e) => handleDateSelect(e.target.value ? new Date(e.target.value) : undefined, 'endDate')}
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