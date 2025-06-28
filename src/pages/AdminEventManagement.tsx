import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar as CalendarIcon, ArrowLeft, Plus, Edit, Trash2, GripVertical, MapPin, Hotel, Car, Plane, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { format, addDays } from "date-fns";
import { cn } from "@/lib/utils";

const ACTIVITY_TYPES = [
  { id: 'accommodation', label: 'Accommodation', icon: Hotel, color: 'bg-blue-500/20 text-blue-500 border-blue-500/30' },
  { id: 'tours', label: 'Tours', icon: MapPin, color: 'bg-green-500/20 text-green-500 border-green-500/30' },
  { id: 'transport', label: 'Transport', icon: Car, color: 'bg-orange-500/20 text-orange-500 border-orange-500/30' },
  { id: 'misc', label: 'Misc', icon: Package, color: 'bg-purple-500/20 text-purple-500 border-purple-500/30' }
];

const AdminEventManagement = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [selectedActivityType, setSelectedActivityType] = useState('accommodation');
  const [isPublished, setIsPublished] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    startDate: null,
    endDate: null,
  });

  const [itinerary, setItinerary] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);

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
      activities: []
    };
    setItinerary([...itinerary, newDay]);
  };

  const addActivity = (dayId) => {
    const selectedType = ACTIVITY_TYPES.find(type => type.id === selectedActivityType);
    const newActivity = {
      id: Date.now(),
      title: "",
      description: "",
      startTime: "",
      endTime: "",
      type: selectedActivityType,
      typeColor: selectedType.color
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
    setItinerary(itinerary.filter(day => day.id !== dayId));
  };

  const handleDragStart = (e, activity, dayId) => {
    setDraggedItem({ activity, dayId });
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, targetDayId) => {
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

  const saveEvent = (publish = false) => {
    console.log("Saving event:", { formData, itinerary, published: publish });
    if (publish) {
      setIsPublished(true);
      console.log("Event published to public site");
    }
    setShowCreateDialog(false);
    // Reset form
    setFormData({ title: "", startDate: null, endDate: null });
    setItinerary([]);
    setIsPublished(false);
  };

  const getActivityTypeIcon = (type) => {
    const activityType = ACTIVITY_TYPES.find(t => t.id === type);
    if (activityType) {
      const IconComponent = activityType.icon;
      return <IconComponent className="w-4 h-4" />;
    }
    return <Package className="w-4 h-4" />;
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

                  {/* Activity Type Filters */}
                  <div className="border-t pt-6">
                    <Label className="text-base font-semibold mb-3 block">Activity Type</Label>
                    <div className="flex flex-wrap gap-2">
                      {ACTIVITY_TYPES.map((type) => {
                        const IconComponent = type.icon;
                        return (
                          <Button
                            key={type.id}
                            variant={selectedActivityType === type.id ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSelectedActivityType(type.id)}
                            className="flex items-center space-x-2"
                          >
                            <IconComponent className="w-4 h-4" />
                            <span>{type.label}</span>
                          </Button>
                        );
                      })}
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
                        <Card key={day.id} className="bg-card border-border">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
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
                                  onClick={() => addActivity(day.id)}
                                >
                                  <Plus className="w-4 h-4 mr-2" />
                                  Add Activity
                                </Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button size="sm" variant="outline">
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
                                      <AlertDialogAction onClick={() => removeDay(day.id)}>
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent
                            className="min-h-[100px] space-y-3"
                            onDragOver={handleDragOver}
                            onDrop={(e) => handleDrop(e, day.id)}
                          >
                            {day.activities.map((activity) => (
                              <div
                                key={activity.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, activity, day.id)}
                                className={cn(
                                  "flex items-center space-x-3 p-3 rounded-lg border transition-colors cursor-move",
                                  activity.typeColor || "bg-muted/30 border-border hover:bg-muted/50"
                                )}
                                style={{ cursor: 'ns-resize' }}
                              >
                                <div className="flex items-center space-x-2">
                                  <GripVertical className="w-4 h-4 text-muted-foreground" />
                                  {getActivityTypeIcon(activity.type)}
                                </div>
                                <div className="flex-1 grid grid-cols-3 gap-3">
                                  <Input
                                    value={activity.title}
                                    onChange={(e) => updateActivity(day.id, activity.id, { title: e.target.value })}
                                    placeholder="Enter activity name (e.g., Check-in at Hotel)"
                                    className="text-sm"
                                  />
                                  <div className="flex space-x-2">
                                    <Input
                                      type="time"
                                      value={activity.startTime}
                                      onChange={(e) => updateActivity(day.id, activity.id, { startTime: e.target.value })}
                                      placeholder="Start time (optional)"
                                      className="text-sm"
                                    />
                                    <Input
                                      type="time"
                                      value={activity.endTime}
                                      onChange={(e) => updateActivity(day.id, activity.id, { endTime: e.target.value })}
                                      placeholder="End time (optional)"
                                      className="text-sm"
                                    />
                                  </div>
                                  <Input
                                    value={activity.description}
                                    onChange={(e) => updateActivity(day.id, activity.id, { description: e.target.value })}
                                    placeholder="Add details (e.g., Room 205, include breakfast)"
                                    className="text-sm"
                                  />
                                </div>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button size="sm" variant="outline">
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
                                      <AlertDialogAction onClick={() => removeActivity(day.id, activity.id)}>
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
