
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

  // Only render if user is logged in
  if (!user) {
    return null;
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-foreground flex items-center justify-between">
          <span className="flex items-center">
            <Heart className="w-5 h-5 mr-2 text-red-500" />
            Community Engagement
          </span>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>{getTotalReactions()} reactions</span>
            <span className="flex items-center">
              <MessageCircle className="w-4 h-4 mr-1" />
              {commentCounts[event.id] || 0} comments
            </span>
          </div>
        </CardTitle>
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
