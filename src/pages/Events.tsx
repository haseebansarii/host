
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, MapPin, Users, Clock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Link, useLocation } from "react-router-dom";
import EventCard from "@/components/EventCard";
import { useEventData } from "@/hooks/useEventData";

const Events = () => {
  const { user, isAdmin } = useAuth();
  const location = useLocation();
  const { events: liveEvents, reactionCounts, userReactions, commentCounts, refreshData } = useEventData();
  
  // Determine back navigation based on where user came from
  const getBackPath = () => {
    if (location.state?.from) {
      return location.state.from;
    }
    // Default navigation
    if (user) {
      return isAdmin ? "/admin" : "/dashboard";
    }
    return "/";
  };
  
  // Mock events with community features - updated Tasmania location
  const mockEvents = [
    {
      id: "550e8400-e29b-41d4-a716-446655440001",
      title: "Tasmania Paranormal Getaway",
      description: "Join us for an intensive paranormal investigation in one of Tasmania's most haunted locations. Experience the supernatural with expert guides and state-of-the-art equipment.",
      start_date: "2026-02-12",
      end_date: "2026-02-16",
      location: "Hobart, Richmond, Port Arthur",
      price: 1200,
      currency: "AUD",
      max_registrations: 15,
      status: "live_online",
      event_type: "paranormal",
      created_at: "2024-01-01",
      custom_fields: null
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440002", 
      title: "USA Paranormal Road Trip",
      description: "Get a sneak peek of our upcoming USA Paranormal Road Trip. Experience some of America's most haunted locations through interactive presentations and virtual tours.",
      start_date: "2026-11-06",
      end_date: "2026-11-18",
      location: "California, Nevada",
      price: 850,
      currency: "USD", 
      max_registrations: 25,
      status: "locked_in", 
      event_type: "paranormal",
      created_at: "2024-01-01",
      custom_fields: null
    }
  ];
  
  const { data: dbEvents = [], isLoading } = useQuery({
    queryKey: ['published-events'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('status', 'published')
        .order('start_date', { ascending: true });
      
      if (error) throw error;
      return data || [];
    }
  });
  
  // Combine mock events with database events
  const allEvents = [...mockEvents, ...dbEvents];

  const formatAustralianDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                   day === 2 || day === 22 ? 'nd' : 
                   day === 3 || day === 23 ? 'rd' : 'th';
    return date.toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).replace(/(\d+)/, `$1${suffix}`);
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
              <Link to={getBackPath()} className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Events</h1>
                <p className="text-muted-foreground">Discover our upcoming paranormal experiences</p>
              </div>
            </div>
          </div>

          {allEvents.length > 0 ? (
            <div className="space-y-8">
              {allEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  reactionCounts={reactionCounts}
                  userReactions={userReactions}
                  commentCounts={commentCounts}
                  onReactionUpdate={refreshData}
                  onCommentUpdate={refreshData}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No live events available at the moment.</p>
              <p className="text-sm mt-2">Check back soon for upcoming paranormal experiences!</p>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Events;
