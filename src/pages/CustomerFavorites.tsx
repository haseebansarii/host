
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
import { useState } from "react";

const CustomerFavorites = () => {
  const { user } = useAuth();
  const { events, reactionCounts, userReactions, commentCounts, refreshData } = useEventData();
  
  // Mock saved events - in real app this would be filtered based on user's saved events
  const savedEventIds = ["1", "2"]; // This would come from user's saved events
  const favoriteEvents = events.filter(event => savedEventIds.includes(event.id));

  const handleRemoveFromFavourites = (eventId: string) => {
    // Here you would remove from favourites
    console.log(`Removing event ${eventId} from favourites`);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Please log in to view your favourites</h2>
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
    <div className="min-h-screen bg-background text-foreground">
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
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">My Favourites</h1>
              <p className="text-xl text-muted-foreground">Events you've saved for later</p>
            </div>
          </div>
          
          {favoriteEvents.length === 0 ? (
            <Card className="bg-card border-border text-center py-12">
              <CardContent>
                <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">No favourites yet</h3>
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
                <Card key={event.id} className="bg-card border-border animate-fade-in-up hover:scale-[1.02] transition-transform duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-2xl text-foreground">{event.title}</CardTitle>
                        <p className="text-lg font-semibold text-[#E7B008]">{event.location}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveFromFavourites(event.id)}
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
