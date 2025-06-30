
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Trash2, GripVertical, Upload } from "lucide-react";
import { Activity } from "@/hooks/useEventForm";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";

interface ActivityCardProps {
  activity: Activity;
  onUpdate: (updates: Partial<Activity>) => void;
  onRemove: () => void;
  onDragStart: (e: React.DragEvent) => void;
}

const ActivityCard = ({ activity, onUpdate, onRemove, onDragStart }: ActivityCardProps) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      onUpdate({ imageUrl, imageFile: file });
    }
  };

  const handleDeleteClick = () => {
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    onRemove();
    setShowDeleteDialog(false);
  };

  return (
    <>
      <div 
        className="bg-card border-border border rounded-lg p-4 space-y-3"
        draggable
        onDragStart={onDragStart}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 flex-1">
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
            onClick={handleDeleteClick}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
        
        <Textarea
          value={activity.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          placeholder="Activity description"
          rows={3}
        />

        <div className="space-y-3">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <Button
              type="button"
              size="sm"
              variant="outline"
              asChild
            >
              <span>
                <Upload className="w-4 h-4 mr-2" />
                Upload Image
              </span>
            </Button>
          </label>

          {activity.imageUrl && (
            <div className="relative">
              <div className="w-24 h-24 border rounded overflow-hidden">
                <img
                  src={activity.imageUrl}
                  alt="Activity preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="absolute -top-2 -right-2 h-6 w-6 p-0 bg-red-500 text-white hover:bg-red-600 rounded-full"
                onClick={() => onUpdate({ imageUrl: undefined, imageFile: undefined })}
              >
                ×
              </Button>
            </div>
          )}
        </div>
      </div>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete this activity?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the activity.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Yes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default ActivityCard;
