
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar as CalendarIcon, ArrowLeft, Plus, Trash2, GripVertical, MapPin, ImagePlus } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { format, addDays } from "date-fns";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const AdminEventManagement = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: "",
    startDate: null,
    endDate: null,
    maxRegistrations: "",
  });

  const [itinerary, setItinerary] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [draggedDay, setDraggedDay] = useState(null);

  const handleDateSelect = (date, field) => {
    if (field === 'startDate') {
      setFormData(prev => ({
        ...prev,
        startDate: date,
        // Auto-set end date to be in the same week or later
        endDate: prev.endDate ? prev.endDate : addDays(date, 4)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        endDate: date
      }));
    }
  };

  const addDay = () => {
    const newDay = {
      id: Date.now(),
      dayNumber: itinerary.length + 1,
      date: formData.startDate ? addDays(formData.startDate, itinerary.length) : new Date(),
      activities: [],
      photos: []
    };
    setItinerary([...itinerary, newDay]);
  };

  const addActivity = (dayId) => {
    const newActivity = {
      id: Date.now(),
      title: "",
      description: ""
    };

    setItinerary(itinerary.map(day => 
      day.id === dayId 
        ? { ...day, activities: [...day.activities, newActivity] }
        : day
    ));
  };

  const updateActivity = (dayId, activityId, updates) => {
    setItinerary(itinerary.map(day => 
      day.id === dayId 
        ? {
            ...day,
            activities: day.activities.map(activity =>
              activity.id === activityId ? { ...activity, ...updates } : activity
            )
          }
        : day
    ));
  };

  const removeActivity = (dayId, activityId) => {
    setItinerary(itinerary.map(day => 
      day.id === dayId
        ? { ...day, activities: day.activities.filter(activity => activity.id !== activityId) }
        : day
    ));
  };

  const removeDay = (dayId) => {
    const updatedItinerary = itinerary.filter(day => day.id !== dayId);
    // Renumber days
    const renumberedItinerary = updatedItinerary.map((day, index) => ({
      ...day,
      dayNumber: index + 1
    }));
    setItinerary(renumberedItinerary);
  };

  const addPhoto = (dayId) => {
    // In a real app, this would open a file picker
    const newPhoto = {
      id: Date.now(),
      url: "/placeholder.svg",
      name: "Day photo"
    };

    setItinerary(itinerary.map(day => 
      day.id === dayId 
        ? { ...day, photos: [...day.photos, newPhoto] }
        : day
    ));
  };

  const removePhoto = (dayId, photoId) => {
    setItinerary(itinerary.map(day => 
      day.id === dayId
        ? { ...day, photos: day.photos.filter(photo => photo.id !== photoId) }
        : day
    ));
  };

  // Activity drag and drop
  const handleActivityDragStart = (e, activity, dayId) => {
    setDraggedItem({ activity, dayId });
    e.dataTransfer.effectAllowed = "move";
    // Prevent text selection during drag
    e.dataTransfer.setData("text/plain", "");
  };

  const handleActivityDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleActivityDrop = (e, targetDayId) => {
    e.preventDefault();
    if (!draggedItem) return;

    const { activity, dayId: sourceDayId } = draggedItem;

    if (sourceDayId !== targetDayId) {
      // Remove from source day
      removeActivity(sourceDayId, activity.id);
      
      // Add to target day
      setItinerary(itinerary.map(day => 
        day.id === targetDayId 
          ? { ...day, activities: [...day.activities, activity] }
          : day
      ));
    }

    setDraggedItem(null);
  };

  // Day drag and drop
  const handleDayDragStart = (e, day) => {
    setDraggedDay(day);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDayDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDayDrop = (e, targetDay) => {
    e.preventDefault();
    if (!draggedDay || draggedDay.id === targetDay.id) {
      setDraggedDay(null);
      return;
    }

    const draggedIndex = itinerary.findIndex(day => day.id === draggedDay.id);
    const targetIndex = itinerary.findIndex(day => day.id === targetDay.id);

    const newItinerary = [...itinerary];
    const [removed] = newItinerary.splice(draggedIndex, 1);
    newItinerary.splice(targetIndex, 0, removed);

    // Renumber days
    const renumberedItinerary = newItinerary.map((day, index) => ({
      ...day,
      dayNumber: index + 1
    }));

    setItinerary(renumberedItinerary);
    setDraggedDay(null);
  };

  const saveEvent = (publish = false) => {
    console.log("Saving event:", { formData, itinerary, published: publish });
    
    if (publish) {
      setIsPublished(true);
      console.log("Event published to public site");
      
      // Ghost confetti animation
      const colors = ['#8B5CF6', '#A855F7', '#C084FC', '#DDD6FE'];
      const confettiCount = 50;
      
      for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = '👻';
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.fontSize = Math.random() * 20 + 15 + 'px';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
          confetti.remove();
        }, 5000);
      }
      
      // Add CSS animation for falling ghosts
      if (!document.querySelector('#ghost-confetti-style')) {
        const style = document.createElement('style');
        style.id = 'ghost-confetti-style';
        style.textContent = `
          @keyframes fall {
            from {
              transform: translateY(-20px) rotate(0deg);
              opacity: 1;
            }
            to {
              transform: translateY(100vh) rotate(360deg);
              opacity: 0;
            }
          }
        `;
        document.head.appendChild(style);
      }
      
      toast({
        title: "Event Published! 👻",
        description: "Your paranormal event is now live on the public site.",
      });
    } else {
      toast({
        title: "Draft Saved! 👻",
        description: "Your event draft has been saved successfully.",
      });
    }
    
    setShowCreateDialog(false);
    // Reset form
    setFormData({ title: "", startDate: null, endDate: null, maxRegistrations: "" });
    setItinerary([]);
    setIsPublished(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div className="flex items-center">
              <Link to="/admin" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Event Management</h1>
                <p className="text-muted-foreground">Create and manage paranormal events with detailed itineraries</p>
              </div>
            </div>
            
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Event
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Event</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  {/* Basic Event Info */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="eventTitle">Event Title</Label>
                      <Input
                        id="eventTitle"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        placeholder="Enter event title (e.g., Tasmania Ghost Hunt)"
                      />
                    </div>
                    <div>
                      <Label htmlFor="maxRegistrations">Maximum Registrations (Optional)</Label>
                      <Input
                        id="maxRegistrations"
                        type="number"
                        value={formData.maxRegistrations}
                        onChange={(e) => setFormData({...formData, maxRegistrations: e.target.value})}
                        placeholder="Leave blank for unlimited"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label>Start Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !formData.startDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.startDate ? format(formData.startDate, "PPP") : "Pick start date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={formData.startDate}
                            onSelect={(date) => handleDateSelect(date, 'startDate')}
                            initialFocus
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    
                    <div>
                      <Label>End Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !formData.endDate && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.endDate ? format(formData.endDate, "PPP") : "Pick end date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={formData.endDate}
                            onSelect={(date) => handleDateSelect(date, 'endDate')}
                            initialFocus
                            className="pointer-events-auto"
                            defaultMonth={formData.startDate || new Date()}
                            disabled={(date) => formData.startDate && date < formData.startDate}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  {/* Itinerary Builder */}
                  <div className="border-t pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold">Itinerary Builder</h3>
                      <Button onClick={addDay} variant="outline">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Day
                      </Button>
                    </div>

                    <div className="space-y-6">
                      {itinerary.map((day) => (
                        <Card 
                          key={day.id} 
                          className="bg-card border-border"
                          draggable
                          onDragStart={(e) => handleDayDragStart(e, day)}
                          onDragOver={handleDayDragOver}
                          onDrop={(e) => handleDayDrop(e, day)}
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
                                  onClick={() => addPhoto(day.id)}
                                >
                                  <ImagePlus className="w-4 h-4 mr-2" />
                                  Add Photo
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => addActivity(day.id)}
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
                                      <AlertDialogAction onClick={() => removeDay(day.id)} className="bg-red-500 hover:bg-red-600">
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
                                        onClick={() => removePhoto(day.id, photo.id)}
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
                              onDragOver={handleActivityDragOver}
                              onDrop={(e) => handleActivityDrop(e, day.id)}
                            >
                              {day.activities.map((activity) => (
                                <div
                                  key={activity.id}
                                  draggable
                                  onDragStart={(e) => handleActivityDragStart(e, activity, day.id)}
                                  className="flex items-start space-x-3 p-4 rounded-lg border border-border bg-muted/20 hover:bg-muted/40 transition-colors cursor-move"
                                  onMouseDown={(e) => {
                                    // Only allow drag from grip handle, not from input fields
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
                                      onChange={(e) => updateActivity(day.id, activity.id, { title: e.target.value })}
                                      placeholder="Enter activity name (e.g., Check-in at Hotel)"
                                      className="text-base font-medium"
                                      onMouseDown={(e) => e.stopPropagation()}
                                      onDragStart={(e) => e.preventDefault()}
                                    />
                                    <Textarea
                                      value={activity.description}
                                      onChange={(e) => updateActivity(day.id, activity.id, { description: e.target.value })}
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
                                        <AlertDialogAction onClick={() => removeActivity(day.id, activity.id)} className="bg-red-500 hover:bg-red-600">
                                          Delete
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                </div>
                              ))}
                              {day.activities.length === 0 && (
                                <div className="text-center py-8 text-muted-foreground">
                                  <p>No activities added yet. Click "Add Activity" to get started.</p>
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                      
                      {itinerary.length === 0 && (
                        <div className="text-center py-12 text-muted-foreground">
                          <p>No days added yet. Click "Add Day" to start building your itinerary.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end space-x-4 pt-6 border-t">
                    <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                      Cancel
                    </Button>
                    <Button variant="outline" onClick={() => saveEvent(false)}>
                      Save Draft
                    </Button>
                    <Button onClick={() => saveEvent(true)}>
                      Save & Publish to Public Site
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Existing Events */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Existing Events</h2>
            <div className="text-center py-12 text-muted-foreground">
              <p>No events created yet. Click "Create New Event" to get started.</p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminEventManagement;
