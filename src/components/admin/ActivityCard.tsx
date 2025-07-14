
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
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
            className="font-medium flex-1"
          />
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              size="sm"
              variant="ghost"
              className="text-[#BA1F1F] hover:text-[#BA1F1F] hover:bg-[#371E1E] border border-gray-600"
            >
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
              <AlertDialogAction 
                onClick={onRemove}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Delete Activity
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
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
