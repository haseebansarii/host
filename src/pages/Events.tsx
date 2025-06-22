
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Ghost, Flame, Eye, MessageCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useState } from "react";

const Events = () => {
  const [reactions, setReactions] = useState({
    tasmania: { heart: 12, ghost: 8, fire: 15, eye: 6 },
    usa: { heart: 24, ghost: 18, fire: 32, eye: 14 },
    sa: { heart: 5, ghost: 3, fire: 7, eye: 2 }
  });

  const [selectedReactions, setSelectedReactions] = useState({
    tasmania: { heart: false, ghost: false, fire: false, eye: false },
    usa: { heart: false, ghost: false, fire: false, eye: false },
    sa: { heart: false, ghost: false, fire: false, eye: false }
  });

  const [comments, setComments] = useState({
    tasmania: 4,
    usa: 8,
    sa: 2
  });

  const [newComment, setNewComment] = useState('');
  const [isLoggedIn] = useState(false); // Mock login state

  const handleReaction = (eventId: string, reactionType: string) => {
    if (!isLoggedIn) return;
    
    const isSelected = selectedReactions[eventId as keyof typeof selectedReactions][reactionType as keyof typeof selectedReactions.tasmania];
    
    setReactions(prev => ({
      ...prev,
      [eventId]: {
        ...prev[eventId as keyof typeof prev],
        [reactionType]: prev[eventId as keyof typeof prev][reactionType as keyof typeof prev.tasmania] + (isSelected ? -1 : 1)
      }
    }));

    setSelectedReactions(prev => ({
      ...prev,
      [eventId]: {
        ...prev[eventId as keyof typeof prev],
        [reactionType]: !prev[eventId as keyof typeof prev][reactionType as keyof typeof prev.tasmania]
      }
    }));
  };

  const events = [
    {
      id: 'tasmania',
      title: 'Tasmania Paranormal Getaway',
      duration: '4 nights',
      description: 'Explore haunted historic sites including Port Arthur and Willow Court Asylum with guided paranormal investigations.',
      reactions: reactions.tasmania,
      commentCount: comments.tasmania
    },
    {
      id: 'usa',
      title: 'USA Paranormal Road Trip',
      duration: '12 nights',
      description: 'An epic cross-country journey through America\'s most haunted locations and supernatural hotspots.',
      reactions: reactions.usa,
      commentCount: comments.usa
    },
    {
      id: 'sa',
      title: 'South Australian Paranormal Adventure',
      duration: 'TBA',
      description: 'No dates yet, more info coming soon. Stay tuned for updates on this exciting new paranormal adventure.',
      reactions: reactions.sa,
      commentCount: comments.sa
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
                        disabled={!isLoggedIn}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-200 hover:scale-110 group ${!isLoggedIn ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <Heart 
                          className={`w-5 h-5 group-hover:text-red-400 ${
                            selectedReactions[event.id as keyof typeof selectedReactions].heart 
                              ? 'text-red-500 fill-red-500' 
                              : 'text-red-500'
                          }`} 
                        />
                        <span className="text-sm font-medium">{event.reactions.heart}</span>
                      </button>
                      
                      <button
                        onClick={() => handleReaction(event.id, 'ghost')}
                        disabled={!isLoggedIn}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-200 hover:scale-110 group ${!isLoggedIn ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <Ghost 
                          className={`w-5 h-5 group-hover:text-purple-300 ${
                            selectedReactions[event.id as keyof typeof selectedReactions].ghost 
                              ? 'text-purple-400 fill-purple-400' 
                              : 'text-purple-400'
                          }`} 
                        />
                        <span className="text-sm font-medium">{event.reactions.ghost}</span>
                      </button>
                      
                      <button
                        onClick={() => handleReaction(event.id, 'fire')}
                        disabled={!isLoggedIn}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-200 hover:scale-110 group ${!isLoggedIn ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <Flame 
                          className={`w-5 h-5 group-hover:text-orange-400 ${
                            selectedReactions[event.id as keyof typeof selectedReactions].fire 
                              ? 'text-orange-500 fill-orange-500' 
                              : 'text-orange-500'
                          }`} 
                        />
                        <span className="text-sm font-medium">{event.reactions.fire}</span>
                      </button>
                      
                      <button
                        onClick={() => handleReaction(event.id, 'eye')}
                        disabled={!isLoggedIn}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-200 hover:scale-110 group ${!isLoggedIn ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <Eye 
                          className={`w-5 h-5 group-hover:text-blue-300 ${
                            selectedReactions[event.id as keyof typeof selectedReactions].eye 
                              ? 'text-blue-400 fill-blue-400' 
                              : 'text-blue-400'
                          }`} 
                        />
                        <span className="text-sm font-medium">{event.reactions.eye}</span>
                      </button>
                    </div>
                  </div>
                  
                  {/* Comments Section */}
                  <div className="border-t border-border pt-4">
                    {isLoggedIn ? (
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <Input 
                            placeholder="Share your thoughts about this event..." 
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            className="flex-1"
                          />
                          <Button size="sm">Post</Button>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Join the discussion with other paranormal enthusiasts!
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-muted-foreground">
                            <MessageCircle className="w-4 h-4" />
                            <span className="text-sm">{event.commentCount} comments</span>
                          </div>
                        </div>
                        <div className="bg-muted/20 rounded-lg p-4 text-center">
                          <p className="text-muted-foreground text-sm">
                            Please <Button variant="link" className="p-0 h-auto text-primary">log in</Button> to leave comments and reactions.
                          </p>
                        </div>
                      </div>
                    )}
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
