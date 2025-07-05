
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, MapPin, Users, Clock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Link, useLocation } from "react-router-dom";

const Events = () => {
  const { user, isAdmin } = useAuth();
  const location = useLocation();
  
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
  
  const { data: events = [], isLoading } = useQuery({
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

          {events.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <div key={event.id} className="bg-card border-border border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-foreground">{event.title}</h3>
                      <span className="px-2 py-1 rounded-full text-xs bg-green-500/20 text-green-500">
                        Live
                      </span>
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      {event.start_date && (
                        <div className="flex items-center text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>
                            {formatAustralianDate(event.start_date)}
                            {event.end_date && ` - ${formatAustralianDate(event.end_date)}`}
                          </span>
                        </div>
                      )}
                      
                      {event.location && (
                        <div className="flex items-center text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>{event.location}</span>
                        </div>
                      )}
                      
                      {event.max_registrations && (
                        <div className="flex items-center text-muted-foreground">
                          <Users className="w-4 h-4 mr-2" />
                          <span>Max {event.max_registrations} participants</span>
                        </div>
                      )}
                      
                      {event.price && (
                        <div className="flex items-center text-muted-foreground">
                          <span className="font-semibold text-foreground">
                            {event.currency || 'AUD'} ${event.price}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    {event.description && (
                      <p className="mt-4 text-muted-foreground text-sm line-clamp-3">
                        {event.description}
                      </p>
                    )}
                    
                    <div className="mt-6 flex items-center justify-between">
                      <Button className="w-full">
                        Book Now
                      </Button>
                    </div>
                  </div>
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
