
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft, Search, Users, Calendar, Download, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { formatAustralianDate } from "@/utils/dateFormat";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const AdminActiveEvents = () => {
  const { user, loading, isAdmin } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedEvents, setExpandedEvents] = useState<Set<string>>(new Set());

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

  // Fetch active events (non-draft events)
  const { data: activeEvents = [] } = useQuery({
    queryKey: ['active-events'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .not('title', 'ilike', '%draft%')
        .order('start_date', { ascending: true });
      
      if (error) {
        console.error('Error fetching active events:', error);
        return [];
      }
      
      return data || [];
    }
  });

  const toggleEventExpansion = (eventId: string) => {
    const newExpanded = new Set(expandedEvents);
    if (newExpanded.has(eventId)) {
      newExpanded.delete(eventId);
    } else {
      newExpanded.add(eventId);
    }
    setExpandedEvents(newExpanded);
  };

  const exportGuestList = (eventName: string) => {
    // Create CSV content
    const csvContent = `Event Name,Guest Name,Email,Registration Date,Payment Status\n${eventName},Sample Guest,guest@example.com,${new Date().toLocaleDateString()},Confirmed`;
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${eventName.replace(/\s+/g, '_')}_guest_list.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const filteredEvents = activeEvents.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
                <h1 className="text-3xl font-bold text-foreground mb-2">Active Events</h1>
                <p className="text-muted-foreground">Manage live events and bookings</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Input 
                placeholder="Search events..." 
                className="w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button size="sm" variant="outline">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <Card className="bg-card border-border">
              <CardContent className="p-12 text-center">
                <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Active Events</h3>
                <p className="text-muted-foreground mb-4">
                  {searchTerm ? 'No events match your search criteria.' : 'Create your first event to start accepting bookings.'}
                </p>
                <Link to="/admin/event-management">
                  <Button>Create Event</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {filteredEvents.map((event) => (
                <Card key={event.id} className="bg-card border-border">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl">{event.title}</CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-2">
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {event.location || 'Location TBD'}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {event.start_date ? formatAustralianDate(event.start_date) : 'Date TBD'}
                          </span>
                          <span className="flex items-center">
                            <Users className="w-4 h-4 mr-1" />
                            0 guests booked {/* TODO: Replace with real booking count */}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => exportGuestList(event.title)}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Export
                        </Button>
                        <Collapsible>
                          <CollapsibleTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => toggleEventExpansion(event.id)}
                            >
                              {expandedEvents.has(event.id) ? 'Hide' : 'Show'} Guests
                            </Button>
                          </CollapsibleTrigger>
                        </Collapsible>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <Collapsible open={expandedEvents.has(event.id)}>
                    <CollapsibleContent>
                      <CardContent>
                        <div className="border-t pt-4">
                          <h4 className="font-semibold mb-3">Booked Guests</h4>
                          {/* Placeholder guest list - TODO: Replace with real booking data */}
                          <div className="text-center py-8 text-muted-foreground">
                            <Users className="w-8 h-8 mx-auto mb-2" />
                            <p>No bookings yet</p>
                            <p className="text-sm">Guest information will appear here when bookings are made</p>
                          </div>
                        </div>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminActiveEvents;
