
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EventReactions from "./EventReactions";
import EventComments from "./EventComments";
import EventFollowButton from "./EventFollowButton";
import { MapPin, Calendar, Moon } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : day === 2 || day === 22 ? 'nd' : day === 3 || day === 23 ? 'rd' : 'th';
    const month = date.toLocaleString('en-AU', { month: 'long' });
    const year = date.getFullYear();
    return `${day}${suffix} ${month}, ${year}`;
  };

  const calculateNights = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return daysDiff;
  };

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
            
            {/* Horizontal metadata row */}
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm mb-2">
              {/* Location */}
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{event.location}</span>
              </div>
              
              {/* Date */}
              {event.start_date && (
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{formatDate(event.start_date)}</span>
                </div>
              )}
              
              {/* Duration */}
              {event.start_date && event.end_date && (
                <div className="flex items-center">
                  <Moon className="w-4 h-4 mr-1" />
                  <span>{calculateNights(event.start_date, event.end_date)} nights</span>
                </div>
              )}
            </div>
          </div>
          
          <EventFollowButton eventId={event.id} />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-muted-foreground leading-relaxed text-left">{event.description}</p>
        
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

export default EventCard;
