
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EventReactions from "./EventReactions";
import EventComments from "./EventComments";
import { Heart } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useState, useEffect } from "react";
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

interface EventCardProps {
  event: Event;
  reactionCounts: ReactionCounts;
  userReactions: UserReactions;
  commentCounts: CommentCounts;
  onReactionUpdate: () => void;
  onCommentUpdate: () => void;
}

const EventCard = ({ 
  event, 
  reactionCounts, 
  userReactions, 
  commentCounts, 
  onReactionUpdate, 
  onCommentUpdate 
}: EventCardProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isSaved, setIsSaved] = useState(false);

  // Check if event is already saved when component mounts
  useEffect(() => {
    const checkIfSaved = async () => {
      if (!user) return;

      try {
        const { data, error } = await supabase
          .from('favorites')
          .select('id')
          .eq('user_id', user.id)
          .eq('event_id', event.id)
          .single();

        if (error && error.code !== 'PGRST116') {
          console.error('Error checking favorite status:', error);
          return;
        }

        setIsSaved(!!data);
      } catch (error) {
        console.error('Error checking favorite status:', error);
      }
    };

    checkIfSaved();
  }, [user, event.id]);

  const handleSaveEvent = async () => {
    if (!user) {
      toast({
        title: "Login required",
        description: "Please log in to save events to your favorites.",
        variant: "destructive",
      });
      return;
    }

    try {
      if (isSaved) {
        // Remove from favorites
        const { error } = await supabase
          .from('favorites')
          .delete()
          .eq('user_id', user.id)
          .eq('event_id', event.id);

        if (error) throw error;
        
        setIsSaved(false);
        toast({
          title: "Removed from favorites",
          description: "Event removed from your favorites list.",
        });
      } else {
        // Add to favorites
        const { error } = await supabase
          .from('favorites')
          .insert({
            user_id: user.id,
            event_id: event.id,
          });

        if (error) throw error;
        
        setIsSaved(true);
        toast({
          title: "Added to favorites",
          description: "Event saved to your favorites list.",
        });
      }
    } catch (error) {
      console.error('Error updating favorites:', error);
      toast({
        title: "Error",
        description: "Failed to update favorites. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="bg-card border-border animate-fade-in-up hover:scale-[1.02] transition-transform duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-2xl text-foreground">{event.title}</CardTitle>
            <p className="text-lg font-semibold text-[#E7B008]">{event.location}</p>
          </div>
          {user && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSaveEvent}
              className={`ml-4 ${isSaved ? 'text-red-500 hover:text-red-600' : 'text-muted-foreground hover:text-[#403514]'}`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-muted-foreground leading-relaxed">{event.description}</p>
        
        <EventReactions
          eventId={event.id}
          reactionCounts={reactionCounts}
          userReactions={userReactions}
          onReactionUpdate={onReactionUpdate}
        />
        
        <EventComments
          eventId={event.id}
          commentCounts={commentCounts}
          onCommentUpdate={onCommentUpdate}
        />
      </CardContent>
    </Card>
  );
};

export default EventCard;
