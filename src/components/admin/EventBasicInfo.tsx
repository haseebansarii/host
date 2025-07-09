
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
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
          <Label>Start Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal mt-1",
                  !formData.startDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.startDate ? formData.startDate.toLocaleDateString('en-AU', { 
                  day: 'numeric',
                  month: 'long', 
                  year: 'numeric' 
                }).replace(/(\d+)/, (match) => {
                  const num = parseInt(match);
                  const suffix = num === 1 || num === 21 || num === 31 ? 'st' : 
                               num === 2 || num === 22 ? 'nd' : 
                               num === 3 || num === 23 ? 'rd' : 'th';
                  return `${num}${suffix}`;
                }) : "Pick start date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={formData.startDate}
                onSelect={(date) => handleDateSelect(date, 'startDate')}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
        
        <div>
          <Label>End Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal mt-1",
                  !formData.endDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.endDate ? formData.endDate.toLocaleDateString('en-AU', { 
                  day: 'numeric',
                  month: 'long', 
                  year: 'numeric' 
                }).replace(/(\d+)/, (match) => {
                  const num = parseInt(match);
                  const suffix = num === 1 || num === 21 || num === 31 ? 'st' : 
                               num === 2 || num === 22 ? 'nd' : 
                               num === 3 || num === 23 ? 'rd' : 'th';
                  return `${num}${suffix}`;
                }) : "Pick end date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={formData.endDate}
                onSelect={(date) => handleDateSelect(date, 'endDate')}
                initialFocus
                defaultMonth={formData.startDate || new Date()}
              />
            </PopoverContent>
          </Popover>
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
