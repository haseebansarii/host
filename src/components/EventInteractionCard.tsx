
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EventReactions from "./EventReactions";
import EventComments from "./EventComments";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { MessageCircle, Heart } from "lucide-react";
import { Link } from "react-router-dom";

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
        {user ? (
          <>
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
          </>
        ) : (
          <div className="bg-muted/20 rounded-lg p-6 text-center space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">Join the Conversation</h3>
              <p className="text-muted-foreground text-sm">
                Sign in to react to events, leave comments, and connect with fellow paranormal enthusiasts.
              </p>
            </div>
            <Link to="/login">
              <Button className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]">
                Sign In to Participate
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default EventInteractionCard;
