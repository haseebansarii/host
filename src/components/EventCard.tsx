
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EventReactions from "./EventReactions";
import EventComments from "./EventComments";
import { Heart, MapPin, Calendar } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  start_date?: string;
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                   day === 2 || day === 22 ? 'nd' : 
                   day === 3 || day === 23 ? 'rd' : 'th';
    const month = date.toLocaleString('en-AU', { month: 'long' });
    const year = date.getFullYear();
    return `${day}${suffix} ${month}, ${year}`;
  };

  const handleSaveEvent = async () => {
    if (!user) return;

    // Temporarily disabled - favorites table not available
    toast({
      title: "Feature temporarily unavailable",
      description: "Favorites functionality is being restored.",
      variant: "destructive",
    });
  };

  return (
    <Card className="bg-card border-border animate-fade-in-up hover:scale-[1.02] transition-transform duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-2xl text-foreground mb-3">{event.title}</CardTitle>
            
            {/* Location with icon */}
            <div className="flex items-center mb-2">
              <MapPin className="w-4 h-4 mr-2 text-[#E7B008]" />
              <p className="text-lg font-semibold text-[#E7B008]">{event.location}</p>
            </div>
            
            {/* Date with icon */}
            {event.start_date && (
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-muted-foreground" />
                <p className="text-muted-foreground">{formatDate(event.start_date)}</p>
              </div>
            )}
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
          eventLocation={event.location}
        />
      </CardContent>
    </Card>
  );
};

export default EventCard;
