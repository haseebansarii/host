
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Upload, Trash2, Edit, Save, Check } from "lucide-react";
import { ItineraryDay, Activity } from "@/hooks/useEventForm";
import ActivityCard from "./ActivityCard";
import { useState } from "react";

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
  const [isEditing, setIsEditing] = useState(!day.isSaved);
  const [isSaved, setIsSaved] = useState(day.isSaved || false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onPhotoUpload(files);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    setIsSaved(true);
    onUpdate({ isSaved: true });
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const photoCount = day.photos?.length || 0;
  const maxPhotos = 20;

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Day {day.dayNumber}</CardTitle>
          <div className="flex items-center space-x-2">
            {isSaved && !isEditing && (
              <Button
                size="sm"
                variant="ghost"
                onClick={handleEdit}
                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950"
              >
                <Edit className="w-4 h-4" />
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              onClick={onRemove}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <Input
          value={day.title || ''}
          onChange={(e) => onUpdate({ title: e.target.value })}
          placeholder="Day title (e.g., Arrival Day)"
          className="mt-2"
          disabled={!isEditing}
        />
      </CardHeader>
      
      <CardContent className="space-y-4">
        {isEditing && (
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
        )}

        {day.photos && day.photos.length > 0 && (
          <div className="grid grid-cols-4 gap-2">
            {day.photos.map((photo, index) => (
              <div key={index} className="relative">
                <div className="w-full h-16 border rounded overflow-hidden">
                  <img
                    src={photo.preview || photo.url}
                    alt={`Day ${day.dayNumber} photo ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                {isEditing && (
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
                )}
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
            <div key={activity.id} className={!isEditing ? "opacity-60 pointer-events-none" : ""}>
              <ActivityCard
                activity={activity}
                onUpdate={(updates) => onUpdateActivity(activity.id, updates)}
                onRemove={() => onRemoveActivity(activity.id)}
                onDragStart={(e) => onDragStart(e, activity)}
              />
            </div>
          ))}
        </div>
        
        {isEditing && (
          <Button
            onClick={onAddActivity}
            variant="outline"
            className="w-full"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Activity
          </Button>
        )}

        {isEditing && (
          <div className="flex justify-end pt-4 border-t">
            <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
              <Save className="w-4 h-4 mr-2" />
              Save Day
            </Button>
          </div>
        )}

        {isSaved && !isEditing && (
          <div className="flex items-center justify-center pt-4 border-t text-green-600">
            <Check className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">Day Saved</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DayCard;
