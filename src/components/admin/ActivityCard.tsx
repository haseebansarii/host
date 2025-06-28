
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { GripVertical, Trash2 } from "lucide-react";
import { Activity } from "@/hooks/useEventForm";

interface ActivityCardProps {
  activity: Activity;
  dayId: number;
  onUpdate: (dayId: number, activityId: number, updates: Partial<Activity>) => void;
  onRemove: (dayId: number, activityId: number) => void;
  onDragStart: (e: React.DragEvent, activity: Activity, dayId: number) => void;
}

const ActivityCard = ({ activity, dayId, onUpdate, onRemove, onDragStart }: ActivityCardProps) => {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, activity, dayId)}
      className="flex items-start space-x-3 p-4 rounded-lg border border-border bg-muted/20 hover:bg-muted/40 transition-colors cursor-move"
      onMouseDown={(e) => {
        const target = e.target as HTMLElement;
        if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
          e.stopPropagation();
        }
      }}
    >
      <GripVertical className="w-5 h-5 text-muted-foreground cursor-move mt-2 flex-shrink-0" />
      <div className="flex-1 space-y-3">
        <Input
          value={activity.title}
          onChange={(e) => onUpdate(dayId, activity.id, { title: e.target.value })}
          placeholder="Enter activity name (e.g., Check-in at Hotel)"
          className="text-base font-medium"
          onMouseDown={(e) => e.stopPropagation()}
          onDragStart={(e) => e.preventDefault()}
        />
        <Textarea
          value={activity.description}
          onChange={(e) => onUpdate(dayId, activity.id, { description: e.target.value })}
          placeholder="Add activity details (e.g., Room 205, include breakfast)"
          className="min-h-[80px] resize-y"
          onMouseDown={(e) => e.stopPropagation()}
          onDragStart={(e) => e.preventDefault()}
        />
      </div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button size="sm" variant="outline" className="text-red-500 hover:text-red-600 hover:bg-red-50 flex-shrink-0 mt-2">
            <Trash2 className="w-4 h-4" />
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Activity</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this activity? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => onRemove(dayId, activity.id)} className="bg-red-500 hover:bg-red-600">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ActivityCard;
