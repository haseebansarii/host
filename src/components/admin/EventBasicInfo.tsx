
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { EventFormData } from "@/hooks/useEventForm";

interface EventBasicInfoProps {
  formData: EventFormData;
  setFormData: (data: EventFormData) => void;
  handleDateSelect: (date: Date | undefined, field: 'startDate' | 'endDate') => void;
}

const EventBasicInfo = ({ formData, setFormData, handleDateSelect }: EventBasicInfoProps) => {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="eventTitle">Event Title</Label>
          <Input
            id="eventTitle"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            placeholder="Enter event title (e.g., Tasmania Ghost Hunt)"
          />
        </div>
        <div>
          <Label htmlFor="maxRegistrations">Maximum Registrations (Optional)</Label>
          <Input
            id="maxRegistrations"
            type="number"
            value={formData.maxRegistrations}
            onChange={(e) => setFormData({...formData, maxRegistrations: e.target.value})}
            placeholder="Leave blank for unlimited"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label>Start Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !formData.startDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.startDate ? format(formData.startDate, "PPP") : "Pick start date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={formData.startDate}
                onSelect={(date) => handleDateSelect(date, 'startDate')}
                initialFocus
                className="pointer-events-auto"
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
                  "w-full justify-start text-left font-normal",
                  !formData.endDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.endDate ? format(formData.endDate, "PPP") : "Pick end date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={formData.endDate}
                onSelect={(date) => handleDateSelect(date, 'endDate')}
                initialFocus
                className="pointer-events-auto"
                defaultMonth={formData.startDate || new Date()}
                disabled={(date) => formData.startDate && date < formData.startDate}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
};

export default EventBasicInfo;
