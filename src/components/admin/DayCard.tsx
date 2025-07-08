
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
        <CardTitle className="text-lg">
          Day {day.dayNumber} - {day.date ? new Date(day.date).toLocaleDateString('en-AU', { 
            weekday: 'long', 
            day: 'numeric',
            month: 'long', 
            year: 'numeric' 
          }).replace(/(\d+)/, (match) => {
            const num = parseInt(match);
            const suffix = num === 1 || num === 21 || num === 31 ? 'st' : 
                         num === 2 || num === 22 ? 'nd' : 
                         num === 3 || num === 23 ? 'rd' : 'th';
            return `${num}${suffix}`;
          }) : 'Date not set'}
        </CardTitle>
          <Button
            size="sm"
            variant="ghost"
            onClick={onRemove}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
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
                  className="w-full h-16 object-cover rounded border aspect-square"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 rounded-full text-[#BA1F1F] hover:text-[#BA1F1F]"
                  style={{ backgroundColor: '#371E1E' }}
                  onClick={() => {
                    const updatedPhotos = day.photos?.filter((_, i) => i !== index) || [];
                    onUpdate({ photos: updatedPhotos });
                  }}
                >
                  <span className="text-sm font-bold">×</span>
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
