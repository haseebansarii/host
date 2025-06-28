import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar as CalendarIcon, ArrowLeft, Plus, Edit, Trash2, GripVertical, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { format, addDays } from "date-fns";
import { cn } from "@/lib/utils";

const AdminEventManagement = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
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
    const newActivity = {
      id: Date.now(),
      title: "New Activity",
      description: "",
      startTime: "09:00",
      endTime: "10:00",
      type: "activity"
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
  };

  const handleDragOver = (e) => {
    e.preventDefault();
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

  const saveEvent = () => {
    console.log("Saving event:", { formData, itinerary });
    setShowCreateDialog(false);
    // Reset form
    setFormData({ title: "", startDate: null, endDate: null });
    setItinerary([]);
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
                        placeholder="Enter event title"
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
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => removeDay(day.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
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
                                className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg border border-border hover:bg-muted/50 cursor-move transition-colors"
                              >
                                <GripVertical className="w-4 h-4 text-muted-foreground" />
                                <div className="flex-1 grid grid-cols-3 gap-3">
                                  <Input
                                    value={activity.title}
                                    onChange={(e) => updateActivity(day.id, activity.id, { title: e.target.value })}
                                    placeholder="Activity title"
                                    className="text-sm"
                                  />
                                  <div className="flex space-x-2">
                                    <Input
                                      type="time"
                                      value={activity.startTime}
                                      onChange={(e) => updateActivity(day.id, activity.id, { startTime: e.target.value })}
                                      className="text-sm"
                                    />
                                    <Input
                                      type="time"
                                      value={activity.endTime}
                                      onChange={(e) => updateActivity(day.id, activity.id, { endTime: e.target.value })}
                                      className="text-sm"
                                    />
                                  </div>
                                  <Input
                                    value={activity.description}
                                    onChange={(e) => updateActivity(day.id, activity.id, { description: e.target.value })}
                                    placeholder="Description"
                                    className="text-sm"
                                  />
                                </div>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => removeActivity(day.id, activity.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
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
                    <Button onClick={saveEvent}>
                      Save Event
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
