
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Plus, Upload, Trash2, ChevronUp, ChevronDown } from "lucide-react";
import { ItineraryDay, Activity } from "@/hooks/useEventForm";
import ActivityCard from "./ActivityCard";

interface DayCardProps {
  day: ItineraryDay;
  dayIndex: number;
  totalDays: number;
  onUpdate: (updates: Partial<ItineraryDay>) => void;
  onRemove: () => void;
  onAddActivity: () => void;
  onUpdateActivity: (activityId: number, updates: Partial<Activity>) => void;
  onRemoveActivity: (activityId: number) => void;
  onDragStart: (e: React.DragEvent, activity: Activity) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onPhotoUpload: (files: File[]) => void;
  onMoveDayUp: () => void;
  onMoveDayDown: () => void;
}

const DayCard = ({
  day,
  dayIndex,
  totalDays,
  onUpdate,
  onRemove,
  onAddActivity,
  onUpdateActivity,
  onRemoveActivity,
  onDragStart,
  onDragOver,
  onDrop,
  onPhotoUpload,
  onMoveDayUp,
  onMoveDayDown
}: DayCardProps) => {
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onPhotoUpload(files);
    }
  };

  const photoCount = day.photos?.length || 0;
  const maxPhotos = 12;

  return (
    <Card className="bg-card border-border transition-all duration-200 hover:border-primary/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="w-full">
            {/* Day and Date Section with Arrow Controls */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="text-lg font-medium text-white">
                  Day {day.dayNumber}
                </div>
              </div>
              <div className="text-lg text-muted-foreground flex-1 text-center">
                {day.date ? new Date(day.date).toLocaleDateString('en-AU', { 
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
                }).replace(/(\w+) (\d{4})/, '$1, $2') : 'Date not set'}
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex flex-col space-y-0.5 mr-6">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={onMoveDayUp}
                    disabled={dayIndex === 0}
                    className="h-10 w-10 p-0 hover:bg-muted"
                  >
                    <ChevronUp className="w-6 h-6" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={onMoveDayDown}
                    disabled={dayIndex === totalDays - 1}
                    className="h-10 w-10 p-0 hover:bg-muted"
                  >
                    <ChevronDown className="w-6 h-6" />
                  </Button>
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
                   <AlertDialogContent className="bg-[#371E1E]">
                   <AlertDialogHeader>
                     <AlertDialogTitle className="text-[#BA1F1F] flex items-center">
                       <Trash2 className="w-4 h-4 mr-2" />
                       Delete Day {day.dayNumber}
                     </AlertDialogTitle>
                     <AlertDialogDescription>
                       Are you sure you want to delete this day? This action cannot be undone and will remove all activities and photos associated with this day.
                     </AlertDialogDescription>
                   </AlertDialogHeader>
                   <AlertDialogFooter>
                     <AlertDialogCancel>Cancel</AlertDialogCancel>
                     <AlertDialogAction 
                       onClick={onRemove}
                       className="bg-[#BA1F1F] text-white hover:bg-[#BA1F1F]/90"
                     >
                       <Trash2 className="w-4 h-4 mr-2" />
                       Delete Day
                     </AlertDialogAction>
                   </AlertDialogFooter>
                   </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </div>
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
                  className="w-full aspect-square object-cover rounded border"
                />
                   <Button
                     size="sm"
                     variant="ghost"
                     className="absolute -top-1 -right-1 h-7 w-7 p-0 rounded-full text-[#BA1F1F] hover:text-[#BA1F1F] hover:bg-[#371E1E] text-lg font-bold border border-gray-600"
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
          className="space-y-3 relative"
          onDragOver={onDragOver}
          onDrop={onDrop}
        >
          {day.activities.map((activity, index) => (
            <div key={activity.id} className="relative">
              <ActivityCard
                activity={activity}
                onUpdate={(updates) => onUpdateActivity(activity.id, updates)}
                onRemove={() => onRemoveActivity(activity.id)}
                onDragStart={(e) => onDragStart(e, activity)}
              />
              <div 
                className="absolute top-0 left-0 w-full h-0.5 opacity-0 transition-opacity duration-200 pointer-events-none drop-zone-indicator"
                style={{ backgroundColor: '#E7B008' }}
                data-drop-index={index}
              />
            </div>
          ))}
          <div 
            className="w-full h-0.5 opacity-0 transition-opacity duration-200 pointer-events-none drop-zone-indicator"
            style={{ backgroundColor: '#E7B008' }}
            data-drop-index={day.activities.length}
          />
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
