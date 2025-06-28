
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import EventReactions from "@/components/EventReactions";
import EventComments from "@/components/EventComments";
import { Heart, ArrowLeft } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
import { useEventData } from "@/hooks/useEventData";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const CustomerFavorites = () => {
  const { user } = useAuth();
  const { events, reactionCounts, userReactions, commentCounts, refreshData } = useEventData();
  const { toast } = useToast();
  const [favoriteEvents, setFavoriteEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFavoriteEvents = async () => {
    if (!user) return;

    try {
      const { data: favorites, error } = await supabase
        .from('favorites')
        .select('event_id')
        .eq('user_id', user.id);

      if (error) throw error;

      const favoriteEventIds = favorites?.map(fav => fav.event_id) || [];
      const filteredEvents = events.filter(event => favoriteEventIds.includes(event.id));
      setFavoriteEvents(filteredEvents);
    } catch (error) {
      console.error('Error fetching favorite events:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && events.length > 0) {
      fetchFavoriteEvents();
    } else {
      setLoading(false);
    }
  }, [user, events]);

  const handleRemoveFromFavorites = async (eventId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('event_id', eventId);

      if (error) throw error;

      setFavoriteEvents(prev => prev.filter(event => event.id !== eventId));
      toast({
        title: "Removed from favorites",
        description: "Event removed from your favorites list.",
      });
    } catch (error) {
      console.error('Error removing from favorites:', error);
      toast({
        title: "Error",
        description: "Failed to remove from favorites. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FFFFF0] text-foreground">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Please log in to view your favorites</h2>
            <Link to="/login">
              <Button>Login</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFF0] text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-8 animate-fade-in-up">
            <Link to="/dashboard" className="mr-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">My Favorites</h1>
              <p className="text-xl text-muted-foreground">Events you've saved for later</p>
            </div>
          </div>
          
          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading your favorites...</p>
            </div>
          ) : favoriteEvents.length === 0 ? (
            <Card className="bg-white border-border text-center py-12">
              <CardContent>
                <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
                <p className="text-muted-foreground mb-4">
                  Start exploring events and save the ones you're interested in!
                </p>
                <Link to="/events">
                  <Button>Explore Events</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-8">
              {favoriteEvents.map((event) => (
                <Card key={event.id} className="bg-white border-border animate-fade-in-up hover:scale-[1.02] transition-transform duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-2xl text-foreground">{event.title}</CardTitle>
                        <p className="text-lg font-semibold text-[#E7B008]">{event.location}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveFromFavorites(event.id)}
                        className="ml-4 text-red-500 hover:text-red-600"
                      >
                        <Heart className="w-5 h-5 fill-current" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                    
                    <EventReactions
                      eventId={event.id}
                      reactionCounts={reactionCounts}
                      userReactions={userReactions}
                      onReactionUpdate={refreshData}
                    />
                    
                    <EventComments
                      eventId={event.id}
                      commentCounts={commentCounts}
                      onCommentUpdate={refreshData}
                    />
                  </CardContent>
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

export default CustomerFavorites;
