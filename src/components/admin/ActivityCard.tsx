
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Trash2, GripVertical } from "lucide-react";
import { Activity } from "@/hooks/useEventForm";

interface ActivityCardProps {
  activity: Activity;
  onUpdate: (updates: Partial<Activity>) => void;
  onRemove: () => void;
  onDragStart: (e: React.DragEvent) => void;
}

const ActivityCard = ({ activity, onUpdate, onRemove, onDragStart }: ActivityCardProps) => {
  return (
    <div 
      className="bg-card border-border border rounded-lg p-4 space-y-3"
      draggable
      onDragStart={onDragStart}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
          <Input
            value={activity.title}
            onChange={(e) => onUpdate({ title: e.target.value })}
            placeholder="Activity title"
            className="font-medium"
          />
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={onRemove}
          className="text-destructive hover:text-destructive"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <Input
          type="time"
          value={activity.startTime || ''}
          onChange={(e) => onUpdate({ startTime: e.target.value })}
          placeholder="Start time"
        />
        <Input
          type="time"
          value={activity.endTime || ''}
          onChange={(e) => onUpdate({ endTime: e.target.value })}
          placeholder="End time"
        />
      </div>
      
      <Textarea
        value={activity.description}
        onChange={(e) => onUpdate({ description: e.target.value })}
        placeholder="Activity description"
        rows={3}
      />
    </div>
  );
};

export default ActivityCard;
