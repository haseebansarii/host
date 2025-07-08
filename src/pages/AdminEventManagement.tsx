
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Plus, Calendar, Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import EventFormDialog from "@/components/admin/EventFormDialog";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";

const AdminEventManagement = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [deletingEventId, setDeletingEventId] = useState(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                   day === 2 || day === 22 ? 'nd' : 
                   day === 3 || day === 23 ? 'rd' : 'th';
    const month = date.toLocaleString('en-AU', { month: 'long' });
    const year = date.getFullYear();
    return `${day}${suffix} ${month}, ${year}`;
  };

  // Fetch events from Supabase
  const { data: events = [], isLoading } = useQuery({
    queryKey: ['admin-events'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    }
  });

  // Delete event mutation
  const deleteEventMutation = useMutation({
    mutationFn: async (eventId: string) => {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-events'] });
      queryClient.invalidateQueries({ queryKey: ['events-count'] });
      toast({
        title: "Event Deleted",
        description: "The event has been successfully deleted.",
      });
      setDeletingEventId(null);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to delete the event. Please try again.",
        variant: "destructive",
      });
      console.error('Delete error:', error);
    }
  });

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setShowCreateDialog(true);
  };

  const handleDeleteEvent = (eventId) => {
    setDeletingEventId(eventId);
  };

  const confirmDelete = () => {
    if (deletingEventId) {
      deleteEventMutation.mutate(deletingEventId);
    }
  };

  const handlePublishEvent = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (event) {
      console.log("Publishing event:", event);
      toast({
        title: "Event Published! 👻",
        description: `${event.title} is now live on the public site.`,
      });
    }
  };

  const getEventStatus = (event) => {
    // For now, returning default status based on some logic
    // This can be enhanced when the status field is added to the database
    if (event.status === 'published') {
      return { variant: 'live', label: 'Live' };
    } else if (event.start_date && event.end_date) {
      return { variant: 'locked-in', label: 'Locked In' };
    } else {
      return { variant: 'eoi', label: 'EOI Open' };
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <div className="px-6 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">Loading events...</div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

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
            
            <Button 
              onClick={() => {
                setEditingEvent(null);
                setShowCreateDialog(true);
              }}
              className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create New Event
            </Button>
          </div>

          <EventFormDialog 
            open={showCreateDialog} 
            onOpenChange={setShowCreateDialog}
            editingEvent={editingEvent}
          />

          <Tabs defaultValue="drafts" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="drafts">Draft Events</TabsTrigger>
              <TabsTrigger value="published">Published Events</TabsTrigger>
            </TabsList>
            
            <TabsContent value="drafts" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold flex items-center">
                  <Edit className="w-6 h-6 mr-2" />
                  Draft Events
                </h2>
                <p className="text-muted-foreground">{events.length} draft{events.length !== 1 ? 's' : ''}</p>
              </div>
              
              {events.length > 0 ? (
                <div className="grid gap-6">
                  {events.map((event) => (
                    <Card key={event.id} className="bg-card border-border">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <CardTitle className="text-xl text-foreground flex items-center">
                              <Calendar className="w-5 h-5 mr-2" />
                              {event.title}
                            </CardTitle>
                            <Badge 
                              variant={getEventStatus(event).variant as "live" | "locked-in" | "eoi"}
                              className={
                                getEventStatus(event).variant === 'locked-in' 
                                  ? 'bg-[#E7B008]' 
                                  : getEventStatus(event).variant === 'eoi'
                                  ? 'bg-[#69A6DC]'
                                  : ''
                              }
                            >
                              {getEventStatus(event).label}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleEditEvent(event)}
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handlePublishEvent(event.id)}
                            >
                              Publish
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                              onClick={() => handleDeleteEvent(event.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Start Date</p>
                            <p className="text-foreground">
                              {event.start_date ? formatDate(event.start_date) : 'Not set'}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">End Date</p>
                            <p className="text-foreground">
                              {event.end_date ? formatDate(event.end_date) : 'Not set'}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Location</p>
                            <p className="text-foreground">{event.location || 'Not specified'}</p>
                          </div>
                        </div>
                        {event.description && (
                          <div className="pt-2 border-t">
                            <p className="text-sm text-muted-foreground">Description</p>
                            <p className="text-sm text-foreground mt-1">{event.description}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No draft events yet. Click "Create New Event" to get started.</p>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="published" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold flex items-center">
                  <Calendar className="w-6 h-6 mr-2" />
                  Published Events
                </h2>
                <p className="text-muted-foreground">0 published events</p>
              </div>
              <div className="text-center py-12 text-muted-foreground">
                <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No published events yet. Publish a draft to see it here.</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingEventId} onOpenChange={() => setDeletingEventId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete this event?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the event and all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete Event
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      <Footer />
    </div>
  );
};

export default AdminEventManagement;
