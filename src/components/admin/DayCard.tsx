
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Upload, Trash2 } from "lucide-react";
import { ItineraryDay, Activity } from "@/hooks/useEventForm";
import ActivityCard from "./ActivityCard";

interface DayCardProps {
  day: ItineraryDay;
  onUpdate: (updates: Partial<ItineraryDay>) => void;
  onRemove: () => void;
  onAddActivity: () => void;
  onUpdateActivity: (activityId: number, updates: Partial<Activity>) => void;
  onRemoveActivity: (activityId: number) => void;
  onDragStart: (e: React.DragEvent, activity: Activity) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onPhotoUpload: (files: File[]) => void;
}

const DayCard = ({
  day,
  onUpdate,
  onRemove,
  onAddActivity,
  onUpdateActivity,
  onRemoveActivity,
  onDragStart,
  onDragOver,
  onDrop,
  onPhotoUpload
}: DayCardProps) => {
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onPhotoUpload(files);
    }
  };

  const photoCount = day.photos?.length || 0;
  const maxPhotos = 20;

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Day {day.dayNumber}</CardTitle>
          <Button
            size="sm"
            variant="ghost"
            onClick={onRemove}
            className="text-red-500 hover:text-red-600 hover:bg-red-50"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
        <Input
          value={day.title || ''}
          onChange={(e) => onUpdate({ title: e.target.value })}
          placeholder="Day title (e.g., Arrival Day)"
          className="mt-2"
        />
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
              disabled={photoCount >= maxPhotos}
            />
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={photoCount >= maxPhotos}
              asChild
            >
              <span>
                <Upload className="w-4 h-4 mr-2" />
                Add Photos
              </span>
            </Button>
          </label>
          <span className="text-sm text-muted-foreground">
            {photoCount} / {maxPhotos} photos
          </span>
        </div>

        {day.photos && day.photos.length > 0 && (
          <div className="grid grid-cols-4 gap-2">
            {day.photos.map((photo, index) => (
              <div key={index} className="relative">
                <img
                  src={photo.preview || photo.url}
                  alt={`Day ${day.dayNumber} photo ${index + 1}`}
                  className="w-full h-16 object-cover rounded border"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute -top-2 -right-2 h-6 w-6 p-0 bg-red-500 text-white hover:bg-red-600 rounded-full"
                  onClick={() => {
                    const updatedPhotos = day.photos?.filter((_, i) => i !== index) || [];
                    onUpdate({ photos: updatedPhotos });
                  }}
                >
                  ×
                </Button>
              </div>
            ))}
          </div>
        )}
        
        <div
          className="space-y-3"
          onDragOver={onDragOver}
          onDrop={onDrop}
        >
          {day.activities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onUpdate={(updates) => onUpdateActivity(activity.id, updates)}
              onRemove={() => onRemoveActivity(activity.id)}
              onDragStart={(e) => onDragStart(e, activity)}
            />
          ))}
        </div>
        
        <Button
          onClick={onAddActivity}
          variant="outline"
          className="w-full"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Activity
        </Button>
      </CardContent>
    </Card>
  );
};

export default DayCard;
