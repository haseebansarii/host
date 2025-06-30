
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, GripVertical, Trash2, Camera, X } from "lucide-react";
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
  onActivityDragStart: (e: React.DragEvent, dayId: number, activityId: number) => void;
  onActivityDragOver: (e: React.DragEvent) => void;
  onActivityDrop: (e: React.DragEvent, dayId: number) => void;
  onDayDragStart: (e: React.DragEvent, dayId: number) => void;
  onDayDragOver: (e: React.DragEvent) => void;
  onDayDrop: (e: React.DragEvent) => void;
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
  const maxPhotos = 20;
  const photoCount = day.photos.length;

  return (
    <Card 
      className="bg-card border-border"
      draggable
      onDragStart={(e) => onDayDragStart(e, day.id)}
      onDragOver={onDayDragOver}
      onDrop={(e) => onDayDrop(e)}
    >
      <CardHeader className="cursor-move">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center text-lg">
            <GripVertical className="w-5 h-5 mr-2 text-muted-foreground" />
            Day {day.dayNumber} - {day.date.toLocaleDateString()}
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onRemoveDay(day.id)}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Activities Section */}
        <div className="space-y-3">
          {day.activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onUpdate={(updates) => onUpdateActivity(day.id, activity.id, updates)}
              onRemove={() => onRemoveActivity(day.id, activity.id)}
              onDragStart={(e) => onActivityDragStart(e, day.id, activity.id)}
              onDragOver={onActivityDragOver}
              onDrop={(e) => onActivityDrop(e, day.id)}
            />
          ))}
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onAddActivity(day.id)}
            className="w-full"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Activity
          </Button>
        </div>

        {/* Photos Section */}
        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium">Photos</h4>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-muted-foreground">
                {photoCount} / {maxPhotos} photos
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onAddPhoto(day.id)}
                disabled={photoCount >= maxPhotos}
              >
                <Camera className="w-4 h-4 mr-2" />
                Add Photos
              </Button>
            </div>
          </div>
          
          {day.photos.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {day.photos.map((photo) => (
                <div key={photo.id} className="relative group">
                  <img
                    src={photo.url}
                    alt={photo.name}
                    className="w-full h-20 object-cover rounded-md border"
                  />
                  <Button
                    variant="destructive"
                    size="sm"
                    className="absolute -top-2 -right-2 w-6 h-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => onRemovePhoto(day.id, photo.id)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                  <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 rounded-b-md truncate">
                    {photo.name}
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {photoCount >= maxPhotos && (
            <p className="text-xs text-orange-600 mt-2">
              Maximum photo limit reached for this day.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default DayCard;
