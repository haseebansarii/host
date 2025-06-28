
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { GripVertical, MapPin, Plus, ImagePlus, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { ItineraryDay } from "@/hooks/useEventForm";
import ActivityCard from "./ActivityCard";

interface DayCardProps {
  day: ItineraryDay;
  onAddActivity: (dayId: number) => void;
  onUpdateActivity: (dayId: number, activityId: number, updates: any) => void;
  onRemoveActivity: (dayId: number, activityId: number) => void;
  onRemoveDay: (dayId: number) => void;
  onAddPhoto: (dayId: number) => void;
  onRemovePhoto: (dayId: number, photoId: number) => void;
  onActivityDragStart: (e: React.DragEvent, activity: any, dayId: number) => void;
  onActivityDragOver: (e: React.DragEvent) => void;
  onActivityDrop: (e: React.DragEvent, dayId: number) => void;
  onDayDragStart: (e: React.DragEvent, day: ItineraryDay) => void;
  onDayDragOver: (e: React.DragEvent) => void;
  onDayDrop: (e: React.DragEvent, day: ItineraryDay) => void;
}

const DayCard = ({
  day,
  onAddActivity,
  onUpdateActivity,
  onRemoveActivity,
  onRemoveDay,
  onAddPhoto,
  onRemovePhoto,
  onActivityDragStart,
  onActivityDragOver,
  onActivityDrop,
  onDayDragStart,
  onDayDragOver,
  onDayDrop
}: DayCardProps) => {
  return (
    <Card 
      className="bg-card border-border"
      draggable
      onDragStart={(e) => onDayDragStart(e, day)}
      onDragOver={onDayDragOver}
      onDrop={(e) => onDayDrop(e, day)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <GripVertical className="w-5 h-5 text-muted-foreground cursor-move" />
            <MapPin className="w-5 h-5 text-primary" />
            <div>
              <CardTitle className="text-lg">Day {day.dayNumber}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {format(day.date, "EEEE, MMMM do, yyyy")}
              </p>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAddPhoto(day.id)}
            >
              <ImagePlus className="w-4 h-4 mr-2" />
              Add Photo
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAddActivity(day.id)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Activity
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="sm" variant="outline" className="text-red-500 hover:text-red-600 hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Day</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete this day? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => onRemoveDay(day.id)} className="bg-red-500 hover:bg-red-600">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Photos */}
        {day.photos.length > 0 && (
          <div className="space-y-2">
            <Label className="text-sm font-medium">Photos</Label>
            <div className="flex flex-wrap gap-2">
              {day.photos.map((photo) => (
                <div key={photo.id} className="relative">
                  <img 
                    src={photo.url} 
                    alt={photo.name}
                    className="w-20 h-20 object-cover rounded border border-border"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute -top-2 -right-2 w-6 h-6 p-0 bg-red-500 hover:bg-red-600 text-white border-red-500"
                    onClick={() => onRemovePhoto(day.id, photo.id)}
                  >
                    ×
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Activities */}
        <div
          className="min-h-[100px] space-y-3"
          onDragOver={onActivityDragOver}
          onDrop={(e) => onActivityDrop(e, day.id)}
        >
          {day.activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              dayId={day.id}
              onUpdate={onUpdateActivity}
              onRemove={onRemoveActivity}
              onDragStart={onActivityDragStart}
            />
          ))}
          {day.activities.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <p>No activities added yet. Click "Add Activity" to get started.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default DayCard;
