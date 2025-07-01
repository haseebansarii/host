
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EventReactions from "./EventReactions";
import EventComments from "./EventComments";
import { useAuth } from "@/hooks/useAuth";
import { MessageCircle, Heart } from "lucide-react";

interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  start_date?: string;
  end_date?: string;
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

interface EventInteractionCardProps {
  event: Event;
  reactionCounts: ReactionCounts;
  userReactions: UserReactions;
  commentCounts: CommentCounts;
  onReactionUpdate: () => void;
  onCommentUpdate: () => void;
}

const EventInteractionCard = ({
  event,
  reactionCounts,
  userReactions,
  commentCounts,
  onReactionUpdate,
  onCommentUpdate
}: EventInteractionCardProps) => {
  const { user } = useAuth();

  const getTotalReactions = () => {
    const eventReactions = reactionCounts[event.id];
    if (!eventReactions) return 0;
    return Object.values(eventReactions).reduce((sum, count) => sum + count, 0);
  };

  return (
    <Card className="bg-card border-border animate-fade-in-up hover:scale-[1.02] transition-transform duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-2xl text-foreground mb-3 text-left">{event.title}</CardTitle>
            <p className="text-muted-foreground leading-relaxed text-left">{event.description}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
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
          eventLocation={event.location} 
          reactionCount={getTotalReactions()} 
        />
      </CardContent>
    </Card>
  );
};

export default EventInteractionCard;
