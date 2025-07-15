
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { EventFormData } from "@/hooks/useEventForm";
import LocationAutocomplete from "./LocationAutocomplete";
import EventStatusSelector, { EventStatus } from "./EventStatusSelector";
import CustomDarkDatePicker from "@/components/ui/custom-dark-date-picker";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

interface EventBasicInfoProps {
  formData: EventFormData;
  setFormData: (data: EventFormData) => void;
  handleDateSelect: (date: Date | undefined, field: 'startDate' | 'endDate') => void;
}

interface Form {
  id: string;
  name: string;
  description?: string;
}

const EventBasicInfo = ({ formData, setFormData, handleDateSelect }: EventBasicInfoProps) => {
  // Fetch available forms
  const { data: forms = [] } = useQuery({
    queryKey: ['forms'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('forms')
        .select('id, name, description')
        .order('name', { ascending: true });
      
      if (error) throw error;
      return data as Form[];
    }
  });

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold">Event Details</h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="title">Event Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => {
              console.log('Title changed to:', e.target.value);
              setFormData({ ...formData, title: e.target.value });
            }}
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
          onChange={(e) => {
            console.log('Description changed to:', e.target.value);
            setFormData({ ...formData, description: e.target.value });
          }}
          placeholder="Enter event description"
          className="mt-1"
          rows={4}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="startDate">Start Date</Label>
          <CustomDarkDatePicker
            id="startDate"
            selected={formData.startDate}
            onChange={(date) => handleDateSelect(date, 'startDate')}
            placeholder="Select start date"
            variant="event"
            className="mt-1"
          />
        </div>
        
        <div>
          <Label htmlFor="endDate">End Date</Label>
          <CustomDarkDatePicker
            id="endDate"
            selected={formData.endDate}
            onChange={(date) => handleDateSelect(date, 'endDate')}
            placeholder="Select end date"
            variant="event"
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
            onChange={(e) => {
              console.log('Max registrations changed to:', e.target.value);
              setFormData({ ...formData, maxRegistrations: e.target.value });
            }}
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

      <div>
        <Label htmlFor="formId">Attach Form (Optional)</Label>
        <Select 
          value={formData.formId || "none"} 
          onValueChange={(value) => setFormData({ ...formData, formId: value === "none" ? undefined : value })}
        >
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Select a form to attach to this event" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No form attached</SelectItem>
            {forms.map((form) => (
              <SelectItem key={form.id} value={form.id}>
                {form.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {formData.formId && (
          <p className="text-xs text-muted-foreground mt-1">
            Customers will need to fill out this form when booking this event.
          </p>
        )}
      </div>
    </div>
  );
};

export default EventBasicInfo;
