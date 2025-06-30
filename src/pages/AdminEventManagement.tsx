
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

const AdminEventManagement = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const { toast } = useToast();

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

  // Mock draft events data with Australian date formatting
  const [draftEvents, setDraftEvents] = useState([
    {
      id: 1,
      title: "Tasmania Ghost Hunt Weekend",
      startDate: "2026-03-15",
      endDate: "2026-03-17",
      maxRegistrations: "15",
      lastModified: "2025-06-20",
      itinerary: []
    },
    {
      id: 2,
      title: "Haunted Historic Walking Tour",
      startDate: "2026-04-10",
      endDate: "2026-04-10",
      maxRegistrations: "25",
      lastModified: "2025-06-18",
      itinerary: []
    }
  ]);

  const handleEditDraft = (event) => {
    setEditingEvent(event);
    setShowCreateDialog(true);
  };

  const handleDeleteDraft = (eventId) => {
    setDraftEvents(draftEvents.filter(event => event.id !== eventId));
    toast({
      title: "Draft Deleted",
      description: "The draft event has been removed.",
    });
  };

  const handlePublishDraft = (eventId) => {
    const event = draftEvents.find(e => e.id === eventId);
    if (event) {
      console.log("Publishing event:", event);
      setDraftEvents(draftEvents.filter(e => e.id !== eventId));
      toast({
        title: "Event Published! 👻",
        description: `${event.title} is now live on the public site.`,
      });
    }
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
                <h2 className="text-2xl font-semibold">Draft Events</h2>
                <p className="text-muted-foreground">{draftEvents.length} draft{draftEvents.length !== 1 ? 's' : ''}</p>
              </div>
              
              {draftEvents.length > 0 ? (
                <div className="grid gap-6">
                  {draftEvents.map((event) => (
                    <Card key={event.id} className="bg-card border-border">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-xl text-foreground flex items-center">
                            <Calendar className="w-5 h-5 mr-2" />
                            {event.title}
                          </CardTitle>
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleEditDraft(event)}
                            >
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handlePublishDraft(event.id)}
                            >
                              Publish
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleDeleteDraft(event.id)}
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
                            <p className="text-foreground">{formatDate(event.startDate)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">End Date</p>
                            <p className="text-foreground">{formatDate(event.endDate)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Max Registrations</p>
                            <p className="text-foreground">{event.maxRegistrations}</p>
                          </div>
                        </div>
                        <div className="pt-2 border-t">
                          <p className="text-sm text-muted-foreground">Last modified: {formatDate(event.lastModified)}</p>
                        </div>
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
                <h2 className="text-2xl font-semibold">Published Events</h2>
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
      
      <Footer />
    </div>
  );
};

export default AdminEventManagement;
