
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import EventInteractionCard from "@/components/EventInteractionCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, MapPin, Users } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";
import { useEventData } from "@/hooks/useEventData";

const Events = () => {
  const { user, isAdmin } = useAuth();
  const {
    events,
    reactionCounts,
    userReactions,
    commentCounts,
    refreshData
  } = useEventData();

  const { data: publishedEvents = [], isLoading } = useQuery({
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

  // Combine published events with the special events from homepage
  const specialEvents = [
    {
      id: 'tasmania-event',
      title: 'Tasmania Paranormal Getaway',
      description: 'Dive deep into Tasmania\'s historic and haunted past with expert guides and exclusive access to locations normally off-limits to the public.',
      location: 'Tasmania, Australia',
      start_date: '2026-02-12'
    },
    {
      id: 'usa-event',
      title: 'American Paranormal Road Trip',
      description: 'Explore America\'s most legendary haunted destinations across multiple states, from historic prisons to abandoned asylums.',
      location: 'United States',
      start_date: '2026-11-06'
    }
  ];

  const allEvents = [...publishedEvents, ...specialEvents];

  const formatAustralianDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : day === 2 || day === 22 ? 'nd' : day === 3 || day === 23 ? 'rd' : 'th';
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
              <Link to={user ? isAdmin ? "/admin" : "/dashboard" : "/"} className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2 text-left">Live Events</h1>
                <p className="text-muted-foreground">Discover our upcoming paranormal experiences</p>
              </div>
            </div>
          </div>

          {allEvents.length > 0 ? (
            <div className="grid gap-8 max-w-4xl mx-auto">
              {allEvents.map(event => (
                <div key={event.id} className="space-y-4">
                  <EventCard 
                    event={event} 
                    reactionCounts={reactionCounts} 
                    userReactions={userReactions} 
                    commentCounts={commentCounts} 
                    onReactionUpdate={refreshData} 
                    onCommentUpdate={refreshData} 
                  />
                  <EventInteractionCard 
                    event={event}
                    reactionCounts={reactionCounts}
                    userReactions={userReactions}
                    commentCounts={commentCounts}
                    onReactionUpdate={refreshData}
                    onCommentUpdate={refreshData}
                  />
                </div>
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
