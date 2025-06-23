
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Ghost, Flame, Eye, MessageCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
}

interface ReactionCounts {
  [eventId: string]: {
    heart: number;
    ghost: number;
    flame: number;
    eye: number;
  };
}

interface UserReactions {
  [eventId: string]: {
    heart: boolean;
    ghost: boolean;
    flame: boolean;
    eye: boolean;
  };
}

interface CommentCounts {
  [eventId: string]: number;
}

const Events = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [events, setEvents] = useState<Event[]>([]);
  const [reactionCounts, setReactionCounts] = useState<ReactionCounts>({});
  const [userReactions, setUserReactions] = useState<UserReactions>({});
  const [commentCounts, setCommentCounts] = useState<CommentCounts>({});
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    fetchEvents();
    fetchReactionCounts();
    fetchCommentCounts();
    if (user) {
      fetchUserReactions();
    }
  }, [user]);

  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching events:', error);
    } else {
      setEvents(data || []);
    }
  };

  const fetchReactionCounts = async () => {
    const { data, error } = await supabase
      .from('reactions')
      .select('event_id, reaction_type');

    if (error) {
      console.error('Error fetching reactions:', error);
      return;
    }

    const counts: ReactionCounts = {};
    data?.forEach((reaction) => {
      if (!counts[reaction.event_id]) {
        counts[reaction.event_id] = { heart: 0, ghost: 0, flame: 0, eye: 0 };
      }
      const reactionType = reaction.reaction_type as keyof typeof counts[reaction.event_id];
      counts[reaction.event_id][reactionType]++;
    });

    setReactionCounts(counts);
  };

  const fetchUserReactions = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('reactions')
      .select('event_id, reaction_type')
      .eq('user_id', user.id);

    if (error) {
      console.error('Error fetching user reactions:', error);
      return;
    }

    const userReactionMap: UserReactions = {};
    data?.forEach((reaction) => {
      if (!userReactionMap[reaction.event_id]) {
        userReactionMap[reaction.event_id] = { heart: false, ghost: false, flame: false, eye: false };
      }
      const reactionType = reaction.reaction_type as keyof typeof userReactionMap[reaction.event_id];
      userReactionMap[reaction.event_id][reactionType] = true;
    });

    setUserReactions(userReactionMap);
  };

  const fetchCommentCounts = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('event_id');

    if (error) {
      console.error('Error fetching comments:', error);
      return;
    }

    const counts: CommentCounts = {};
    data?.forEach((comment) => {
      counts[comment.event_id] = (counts[comment.event_id] || 0) + 1;
    });

    setCommentCounts(counts);
  };

  const handleReaction = async (eventId: string, reactionType: string) => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to react to events.",
        variant: "destructive",
      });
      return;
    }

    const isCurrentlySelected = userReactions[eventId]?.[reactionType as keyof typeof userReactions[eventId]];

    if (isCurrentlySelected) {
      // Remove reaction
      const { error } = await supabase
        .from('reactions')
        .delete()
        .eq('user_id', user.id)
        .eq('event_id', eventId)
        .eq('reaction_type', reactionType);

      if (error) {
        console.error('Error removing reaction:', error);
        return;
      }
    } else {
      // Add reaction
      const { error } = await supabase
        .from('reactions')
        .insert({
          user_id: user.id,
          event_id: eventId,
          reaction_type: reactionType,
        });

      if (error) {
        console.error('Error adding reaction:', error);
        return;
      }
    }

    // Refresh data
    fetchReactionCounts();
    fetchUserReactions();
  };

  const getReactionCount = (eventId: string, reactionType: string) => {
    return reactionCounts[eventId]?.[reactionType as keyof typeof reactionCounts[eventId]] || 0;
  };

  const isReactionSelected = (eventId: string, reactionType: string) => {
    return userReactions[eventId]?.[reactionType as keyof typeof userReactions[eventId]] || false;
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navigation />
      
      <div className="flex-1 px-6 py-16">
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
                  <p className="text-lg font-semibold text-[#E7B008]">{event.location}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                  
                  {/* Reactions Section */}
                  <div className="border-t border-border pt-4">
                    <div className="flex items-center justify-center space-x-6">
                      {[
                        { type: 'heart', icon: Heart, color: 'text-red-500', hoverColor: 'group-hover:text-red-400' },
                        { type: 'ghost', icon: Ghost, color: 'text-purple-400', hoverColor: 'group-hover:text-purple-300' },
                        { type: 'flame', icon: Flame, color: 'text-orange-500', hoverColor: 'group-hover:text-orange-400' },
                        { type: 'eye', icon: Eye, color: 'text-blue-400', hoverColor: 'group-hover:text-blue-300' },
                      ].map(({ type, icon: Icon, color, hoverColor }) => (
                        <button
                          key={type}
                          onClick={() => handleReaction(event.id, type)}
                          disabled={!user}
                          className={`flex items-center space-x-2 px-3 py-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-200 hover:scale-110 group ${
                            !user ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
                        >
                          <Icon 
                            className={`w-5 h-5 ${color} ${hoverColor} ${
                              isReactionSelected(event.id, type) ? `fill-current` : ''
                            }`} 
                          />
                          <span className="text-sm font-medium">{getReactionCount(event.id, type)}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Comments Section */}
                  <div className="border-t border-border pt-4">
                    {user ? (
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
                            <span className="text-sm">{commentCounts[event.id] || 0} comments</span>
                          </div>
                        </div>
                        <div className="bg-muted/20 rounded-lg p-4 text-center">
                          <p className="text-muted-foreground text-sm">
                            Please <Button variant="link" className="p-0 h-auto text-primary" onClick={() => window.location.href = '/login'}>log in</Button> to leave comments and reactions.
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
