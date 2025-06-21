
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Ghost, Flame, Eye } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useState } from "react";

const Events = () => {
  const [reactions, setReactions] = useState({
    tasmania: { heart: 12, ghost: 8, fire: 15, eye: 6 },
    usa: { heart: 24, ghost: 18, fire: 32, eye: 14 },
    sa: { heart: 5, ghost: 3, fire: 7, eye: 2 }
  });

  const handleReaction = (eventId: string, reactionType: string) => {
    setReactions(prev => ({
      ...prev,
      [eventId]: {
        ...prev[eventId as keyof typeof prev],
        [reactionType]: prev[eventId as keyof typeof prev][reactionType as keyof typeof prev.tasmania] + 1
      }
    }));
  };

  const events = [
    {
      id: 'tasmania',
      title: 'Tasmania Paranormal Getaway',
      duration: '4 nights',
      description: 'Explore haunted historic sites including Port Arthur and Willow Court Asylum with guided paranormal investigations.',
      reactions: reactions.tasmania
    },
    {
      id: 'usa',
      title: 'USA Paranormal Road Trip',
      duration: '12 nights',
      description: 'An epic cross-country journey through America\'s most haunted locations and supernatural hotspots.',
      reactions: reactions.usa
    },
    {
      id: 'sa',
      title: 'South Australian Paranormal Adventure',
      duration: 'TBA',
      description: 'No dates yet, more info coming soon. Stay tuned for updates on this exciting new paranormal adventure.',
      reactions: reactions.sa
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Events</h1>
            <p className="text-xl text-muted-foreground">Discover our upcoming paranormal adventures</p>
          </div>
          
          <div className="space-y-8">
            {events.map((event) => (
              <Card key={event.id} className="bg-card border-border animate-fade-in-up hover:scale-[1.02] transition-transform duration-300">
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">{event.title}</CardTitle>
                  <p className="text-lg font-semibold text-[#E7B008]">{event.duration}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                  
                  {/* Reactions Section */}
                  <div className="border-t border-border pt-4">
                    <div className="flex items-center justify-center space-x-6">
                      <button
                        onClick={() => handleReaction(event.id, 'heart')}
                        className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-200 hover:scale-110 group"
                      >
                        <Heart className="w-5 h-5 text-red-500 group-hover:text-red-400" />
                        <span className="text-sm font-medium">{event.reactions.heart}</span>
                      </button>
                      
                      <button
                        onClick={() => handleReaction(event.id, 'ghost')}
                        className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-200 hover:scale-110 group"
                      >
                        <Ghost className="w-5 h-5 text-purple-400 group-hover:text-purple-300" />
                        <span className="text-sm font-medium">{event.reactions.ghost}</span>
                      </button>
                      
                      <button
                        onClick={() => handleReaction(event.id, 'fire')}
                        className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-200 hover:scale-110 group"
                      >
                        <Flame className="w-5 h-5 text-orange-500 group-hover:text-orange-400" />
                        <span className="text-sm font-medium">{event.reactions.fire}</span>
                      </button>
                      
                      <button
                        onClick={() => handleReaction(event.id, 'eye')}
                        className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-200 hover:scale-110 group"
                      >
                        <Eye className="w-5 h-5 text-blue-400 group-hover:text-blue-300" />
                        <span className="text-sm font-medium">{event.reactions.eye}</span>
                      </button>
                    </div>
                  </div>
                  
                  {/* Comments Section */}
                  <div className="border-t border-border pt-4">
                    <div className="bg-muted/20 rounded-lg p-4 text-center">
                      <p className="text-muted-foreground text-sm">
                        Please log in to leave comments and join the discussion about this event.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Events;
