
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
    going: number;
  };
}

interface UserReactions {
  [eventId: string]: {
    heart: boolean;
    ghost: boolean;
    flame: boolean;
    eye: boolean;
    going: boolean;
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
    <Card className="w-full max-w-4xl mx-auto bg-card border-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Heart className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {getTotalReactions()} reactions
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {commentCounts[event.id] || 0} comments
              </span>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <EventReactions
            eventId={event.id}
            reactionCounts={reactionCounts}
            userReactions={userReactions}
            onReactionUpdate={onReactionUpdate}
          />
          
          <EventComments
            eventId={event.id}
            eventLocation={event.location}
            commentCounts={commentCounts}
            onCommentUpdate={onCommentUpdate}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default EventInteractionCard;
