import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export type EventStatus = 'eoi' | 'locked-in' | 'live';

interface EventStatusSelectorProps {
  value: EventStatus;
  onChange: (status: EventStatus) => void;
  showLabel?: boolean;
}

export const getStatusConfig = (status: EventStatus) => {
  switch (status) {
    case 'eoi':
      return {
        label: 'Expression of Interest',
        bg: '#252B47',
        text: '#385CEF'
      };
    case 'locked-in':
      return {
        label: 'Locked In',
        bg: '#403514',
        text: '#E7B008'
      };
    case 'live':
      return {
        label: 'Live Online',
        bg: '#183A2F',
        text: '#12B974'
      };
    default:
      return {
        label: 'Expression of Interest',
        bg: '#252B47',
        text: '#385CEF'
      };
  }
};

export const StatusBadge = ({ status }: { status: EventStatus }) => {
  const config = getStatusConfig(status);
  return (
    <Badge 
      style={{ 
        backgroundColor: config.bg, 
        color: config.text 
      }}
      className="border-0"
    >
      {config.label}
    </Badge>
  );
};

const EventStatusSelector = ({ value, onChange, showLabel = true }: EventStatusSelectorProps) => {
  return (
    <div>
      {showLabel && (
        <label className="text-sm font-medium text-foreground mb-2 block">
          Event Status
        </label>
      )}
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select status">
            <StatusBadge status={value} />
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="eoi">
            <div className="flex items-center gap-2">
              <StatusBadge status="eoi" />
            </div>
          </SelectItem>
          <SelectItem value="locked-in">
            <div className="flex items-center gap-2">
              <StatusBadge status="locked-in" />
            </div>
          </SelectItem>
          <SelectItem value="live">
            <div className="flex items-center gap-2">
              <StatusBadge status="live" />
            </div>
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default EventStatusSelector;