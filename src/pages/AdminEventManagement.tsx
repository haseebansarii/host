
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, MapPin, Plus, Trash2, GripVertical, ArrowLeft, Edit } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  start_date: string;
  end_date: string;
}

interface ItineraryDay {
  id: string;
  day_number: number;
  date: string;
  title: string;
  description: string;
  items: ItineraryItem[];
}

interface ItineraryItem {
  id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  item_type: string;
  sort_order: number;
}

const AdminEventManagement = () => {
  const { user, loading, isAdmin } = useAuth();
  const { toast } = useToast();
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  const [isCreatingEvent, setIsCreatingEvent] = useState(false);
  const [editingItem, setEditingItem] = useState<ItineraryItem | null>(null);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    location: '',
    start_date: '',
    end_date: ''
  });

  // Redirect non-admin users
  if (!loading && (!user || !isAdmin)) {
    return <Navigate to="/login" replace />;
  }

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const fetchItinerary = async (eventId: string) => {
    try {
      const { data: itineraryData, error } = await supabase
        .from('event_itineraries')
        .select(`
          *,
          itinerary_items:itinerary_items(*)
        `)
        .eq('event_id', eventId)
        .order('day_number', { ascending: true });

      if (error) throw error;
      
      const formattedItinerary = itineraryData?.map(day => ({
        ...day,
        items: day.itinerary_items?.sort((a, b) => a.sort_order - b.sort_order) || []
      })) || [];
      
      setItinerary(formattedItinerary);
    } catch (error) {
      console.error('Error fetching itinerary:', error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleCreateEvent = async () => {
    if (!newEvent.title || !newEvent.start_date) {
      toast({
        title: "Error",
        description: "Please fill in required fields (title and start date)",
        variant: "destructive",
      });
      return;
    }

    try {
      const { data, error } = await supabase
        .from('events')
        .insert([newEvent])
        .select()
        .single();

      if (error) throw error;

      setEvents([data, ...events]);
      setNewEvent({
        title: '',
        description: '',
        location: '',
        start_date: '',
        end_date: ''
      });
      setIsCreatingEvent(false);
      toast({
        title: "Success",
        description: "Event created successfully",
      });
    } catch (error) {
      console.error('Error creating event:', error);
      toast({
        title: "Error",
        description: "Failed to create event",
        variant: "destructive",
      });
    }
  };

  const addItineraryDay = async (eventId: string) => {
    try {
      const nextDayNumber = itinerary.length + 1;
      const { data, error } = await supabase
        .from('event_itineraries')
        .insert([{
          event_id: eventId,
          day_number: nextDayNumber,
          date: new Date().toISOString().split('T')[0],
          title: `Day ${nextDayNumber}`,
          description: ''
        }])
        .select()
        .single();

      if (error) throw error;
      
      setItinerary([...itinerary, { ...data, items: [] }]);
      toast({
        title: "Success",
        description: "New day added to itinerary",
      });
    } catch (error) {
      console.error('Error adding itinerary day:', error);
      toast({
        title: "Error",
        description: "Failed to add itinerary day",
        variant: "destructive",
      });
    }
  };

  const addItineraryItem = async (dayId: string) => {
    try {
      const { data, error } = await supabase
        .from('itinerary_items')
        .insert([{
          itinerary_id: dayId,
          title: 'New Activity',
          description: '',
          start_time: '09:00',
          end_time: '10:00',
          item_type: 'activity',
          sort_order: 0
        }])
        .select()
        .single();

      if (error) throw error;

      // Update local state
      setItinerary(prev => prev.map(day => 
        day.id === dayId 
          ? { ...day, items: [...day.items, data] }
          : day
      ));

      toast({
        title: "Success",
        description: "New activity added",
      });
    } catch (error) {
      console.error('Error adding itinerary item:', error);
      toast({
        title: "Error",
        description: "Failed to add activity",
        variant: "destructive",
      });
    }
  };

  const updateEvent = async (eventId: string, updates: Partial<Event>) => {
    try {
      const { error } = await supabase
        .from('events')
        .update(updates)
        .eq('id', eventId);

      if (error) throw error;

      setEvents(prev => prev.map(event => 
        event.id === eventId ? { ...event, ...updates } : event
      ));

      if (selectedEvent?.id === eventId) {
        setSelectedEvent(prev => prev ? { ...prev, ...updates } : null);
      }

      toast({
        title: "Success",
        description: "Event updated successfully",
      });
    } catch (error) {
      console.error('Error updating event:', error);
      toast({
        title: "Error",
        description: "Failed to update event",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <Link to="/admin">
                <Button variant="ghost" size="sm" className="mr-4">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Event Management</h1>
                <p className="text-muted-foreground">Create and manage paranormal events with detailed itineraries</p>
              </div>
            </div>
            
            <Dialog open={isCreatingEvent} onOpenChange={setIsCreatingEvent}>
              <DialogTrigger asChild>
                <Button className="flex items-center">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Event
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Event</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Event Title *</Label>
                    <Input
                      id="title"
                      value={newEvent.title}
                      onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                      placeholder="Enter event title"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newEvent.description}
                      onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                      placeholder="Enter event description"
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={newEvent.location}
                      onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                      placeholder="Enter event location"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="start_date">Start Date *</Label>
                      <Input
                        id="start_date"
                        type="date"
                        value={newEvent.start_date}
                        onChange={(e) => setNewEvent({...newEvent, start_date: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="end_date">End Date</Label>
                      <Input
                        id="end_date"
                        type="date"
                        value={newEvent.end_date}
                        onChange={(e) => setNewEvent({...newEvent, end_date: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsCreatingEvent(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleCreateEvent}>
                      Create Event
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Horizontal scrollable events */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Select Event</h2>
            <div className="flex gap-4 overflow-x-auto pb-4">
              {events.map((event) => (
                <Card
                  key={event.id}
                  className={`min-w-[300px] cursor-pointer transition-all ${
                    selectedEvent?.id === event.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:bg-muted/30'
                  }`}
                  onClick={() => {
                    setSelectedEvent(event);
                    fetchItinerary(event.id);
                  }}
                >
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{event.title}</CardTitle>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2" />
                      {event.start_date}
                    </div>
                    {event.location && (
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-2" />
                        {event.location}
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex gap-2">
                      <Input
                        type="date"
                        value={event.start_date || ''}
                        onChange={(e) => updateEvent(event.id, { start_date: e.target.value })}
                        className="text-xs"
                      />
                      <Input
                        type="date"
                        value={event.end_date || ''}
                        onChange={(e) => updateEvent(event.id, { end_date: e.target.value })}
                        className="text-xs"
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Full-width itinerary builder */}
          {selectedEvent && (
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Itinerary: {selectedEvent.title}</CardTitle>
                  <Button onClick={() => addItineraryDay(selectedEvent.id)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Day
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {itinerary.map((day) => (
                  <div key={day.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-foreground">
                        Day {day.day_number} - {day.date}
                      </h3>
                      <Button
                        size="sm"
                        onClick={() => addItineraryItem(day.id)}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Activity
                      </Button>
                    </div>
                    
                    <div className="space-y-3">
                      {day.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center space-x-3 p-3 bg-muted/20 rounded-lg group"
                          draggable
                        >
                          <GripVertical className="w-4 h-4 text-muted-foreground cursor-move" />
                          <div className="flex-1 grid grid-cols-4 gap-4">
                            <Input
                              value={item.title}
                              placeholder="Activity title"
                              className="font-medium"
                            />
                            <Input
                              value={item.description || ''}
                              placeholder="Description"
                            />
                            <div className="flex gap-2">
                              <Input
                                type="time"
                                value={item.start_time}
                                className="text-sm"
                              />
                              <Input
                                type="time"
                                value={item.end_time}
                                className="text-sm"
                              />
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="text-destructive">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminEventManagement;
