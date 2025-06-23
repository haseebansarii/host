
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EventReactions from "./EventReactions";
import EventComments from "./EventComments";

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
  return (
    <Card className="bg-card border-border animate-fade-in-up hover:scale-[1.02] transition-transform duration-300">
      <CardHeader>
        <CardTitle className="text-2xl text-foreground">{event.title}</CardTitle>
        <p className="text-lg font-semibold text-[#E7B008]">{event.location}</p>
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
