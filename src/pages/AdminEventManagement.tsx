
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
import { formatDateAustralian } from "@/utils/dateFormat";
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

const AdminEventManagement = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [deletingEventId, setDeletingEventId] = useState(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch events from Supabase
  const { data: events = [], isLoading } = useQuery({
    queryKey: ['admin-events'],
    queryFn: async () => {
      console.log('Fetching events from Supabase...');
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching events:', error);
        throw error;
      }
      console.log('Fetched events:', data);
      return data || [];
    }
  });

  // Delete event mutation
  const deleteEventMutation = useMutation({
    mutationFn: async (eventId: string) => {
      console.log('Deleting event:', eventId);
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', eventId);
      
      if (error) {
        console.error('Delete error:', error);
        throw error;
      }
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
      console.error('Delete mutation error:', error);
      toast({
        title: "Error",
        description: "Failed to delete the event. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Publish event mutation
  const publishEventMutation = useMutation({
    mutationFn: async (eventId: string) => {
      console.log('Publishing event:', eventId);
      const { error } = await supabase
        .from('events')
        .update({ status: 'published' })
        .eq('id', eventId);
      
      if (error) {
        console.error('Publish error:', error);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-events'] });
      toast({
        title: "Event Published! 👻",
        description: "The event is now live on the public site.",
      });
    },
    onError: (error) => {
      console.error('Publish mutation error:', error);
      toast({
        title: "Error",
        description: "Failed to publish the event. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleEditEvent = (event) => {
    console.log('Editing event:', event);
    setEditingEvent(event);
    setShowCreateDialog(true);
  };

  const handleDeleteEvent = (eventId) => {
    console.log('Setting event for deletion:', eventId);
    setDeletingEventId(eventId);
  };

  const confirmDelete = () => {
    if (deletingEventId) {
      deleteEventMutation.mutate(deletingEventId);
    }
  };

  const handlePublishEvent = (eventId) => {
    console.log('Publishing event:', eventId);
    publishEventMutation.mutate(eventId);
  };

  const handleDialogClose = () => {
    console.log('Closing dialog, clearing editing event');
    setShowCreateDialog(false);
    setEditingEvent(null);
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

  // Separate draft and published events
  const draftEvents = events.filter(event => event.status !== 'published');
  const publishedEvents = events.filter(event => event.status === 'published');

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div className="flex items-center text-left">
              <Link to="/admin" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="text-left">
                <h1 className="text-3xl font-bold text-foreground mb-2 text-left">Event Management</h1>
                <p className="text-muted-foreground text-left">Create and manage paranormal events with detailed itineraries</p>
              </div>
            </div>
            
            <Button onClick={() => {
              setEditingEvent(null);
              setShowCreateDialog(true);
            }}>
              <Plus className="w-4 h-4 mr-2" />
              Create New Event
            </Button>
          </div>

          <EventFormDialog 
            open={showCreateDialog} 
            onOpenChange={handleDialogClose}
            editingEvent={editingEvent}
          />

          <Tabs defaultValue="drafts" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="drafts">Draft Events</TabsTrigger>
              <TabsTrigger value="published">Published Events</TabsTrigger>
            </TabsList>
            
            <TabsContent value="drafts" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-left">Draft Events</h2>
                <p className="text-muted-foreground">{draftEvents.length} draft{draftEvents.length !== 1 ? 's' : ''}</p>
              </div>
              
              {draftEvents.length > 0 ? (
                <div className="grid gap-6">
                  {draftEvents.map((event) => (
                    <Card key={event.id} className="bg-card border-border">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-xl text-foreground flex items-center text-left">
                            <Calendar className="w-5 h-5 mr-2" />
                            {event.title}
                          </CardTitle>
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
                              disabled={publishEventMutation.isPending}
                            >
                              {publishEventMutation.isPending ? 'Publishing...' : 'Publish'}
                            </Button>
                            <Button 
                              size="sm" 
                              variant="ghost"
                              className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                              onClick={() => handleDeleteEvent(event.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-3 gap-4 text-sm text-left">
                          <div className="text-left">
                            <p className="text-muted-foreground text-left">Start Date</p>
                            <p className="text-foreground text-left">
                              {event.start_date ? formatDateAustralian(event.start_date) : 'Not set'}
                            </p>
                          </div>
                          <div className="text-left">
                            <p className="text-muted-foreground text-left">End Date</p>
                            <p className="text-foreground text-left">
                              {event.end_date ? formatDateAustralian(event.end_date) : 'Not set'}
                            </p>
                          </div>
                          <div className="text-left">
                            <p className="text-muted-foreground text-left">Location</p>
                            <p className="text-foreground text-left">{event.location || 'Not specified'}</p>
                          </div>
                        </div>
                        {event.description && (
                          <div className="pt-2 border-t text-left">
                            <p className="text-sm text-muted-foreground text-left">Description</p>
                            <p className="text-sm text-foreground mt-1 text-left">{event.description}</p>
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
                <h2 className="text-2xl font-semibold text-left">Published Events</h2>
                <p className="text-muted-foreground">{publishedEvents.length} published event{publishedEvents.length !== 1 ? 's' : ''}</p>
              </div>
              
              {publishedEvents.length > 0 ? (
                <div className="grid gap-6">
                  {publishedEvents.map((event) => (
                    <Card key={event.id} className="bg-card border-border">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-xl text-foreground flex items-center text-left">
                            <Calendar className="w-5 h-5 mr-2" />
                            {event.title}
                            <span className="ml-2 px-2 py-1 bg-green-500/20 text-green-500 text-xs rounded-full">
                              Published
                            </span>
                          </CardTitle>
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
                              variant="ghost"
                              className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                              onClick={() => handleDeleteEvent(event.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid md:grid-cols-3 gap-4 text-sm text-left">
                          <div className="text-left">
                            <p className="text-muted-foreground text-left">Start Date</p>
                            <p className="text-foreground text-left">
                              {event.start_date ? formatDateAustralian(event.start_date) : 'Not set'}
                            </p>
                          </div>
                          <div className="text-left">
                            <p className="text-muted-foreground text-left">End Date</p>
                            <p className="text-foreground text-left">
                              {event.end_date ? formatDateAustralian(event.end_date) : 'Not set'}
                            </p>
                          </div>
                          <div className="text-left">
                            <p className="text-muted-foreground text-left">Location</p>
                            <p className="text-foreground text-left">{event.location || 'Not specified'}</p>
                          </div>
                        </div>
                        {event.description && (
                          <div className="pt-2 border-t text-left">
                            <p className="text-sm text-muted-foreground text-left">Description</p>
                            <p className="text-sm text-foreground mt-1 text-left">{event.description}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No published events yet. Publish a draft to see it here.</p>
                </div>
              )}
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
