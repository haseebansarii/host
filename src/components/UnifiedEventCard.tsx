
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Moon } from "lucide-react";
import EventReactions from "./EventReactions";
import EventComments from "./EventComments";
import { useAuth } from "@/hooks/useAuth";

interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  start_date?: string;
  end_date?: string;
  image_url?: string;
  highlights?: string[];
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

interface UnifiedEventCardProps {
  event: Event;
  reactionCounts: ReactionCounts;
  userReactions: UserReactions;
  commentCounts: CommentCounts;
  onReactionUpdate: () => void;
  onCommentUpdate: () => void;
  onWaitlistClick: () => void;
}

const UnifiedEventCard = ({
  event,
  reactionCounts,
  userReactions,
  commentCounts,
  onReactionUpdate,
  onCommentUpdate,
  onWaitlistClick
}: UnifiedEventCardProps) => {
  const { user } = useAuth();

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
    <Card className="bg-card border-border animate-fade-in-up hover:scale-[1.01] transition-transform duration-300">
      <CardHeader>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <CardTitle className="text-2xl text-foreground mb-3 text-left">{event.title}</CardTitle>
            
            {/* Event metadata */}
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm mb-4">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{event.location}</span>
              </div>
              {event.start_date && (
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{formatDate(event.start_date)}</span>
                </div>
              )}
              {event.start_date && event.end_date && (
                <div className="flex items-center">
                  <Moon className="w-4 h-4 mr-1" />
                  <span>{calculateNights(event.start_date, event.end_date)} nights</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Event Image */}
        {event.image_url && (
          <div className="relative mb-6">
            <img 
              src={event.image_url} 
              alt={event.title}
              className="w-full h-[300px] object-cover rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-black/20 rounded-lg pointer-events-none"></div>
          </div>
        )}

        {/* Event Description */}
        <p className="text-muted-foreground leading-relaxed text-left mb-6">{event.description}</p>

        {/* Event Highlights */}
        {event.highlights && event.highlights.length > 0 && (
          <div className="bg-muted/20 border border-border rounded-lg p-4 mb-6">
            <h4 className="text-lg font-semibold text-foreground mb-3 text-left">Event Highlights</h4>
            <ul className="space-y-2 text-muted-foreground">
              {event.highlights.map((highlight, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Join Waitlist Button */}
        <div className="text-center mb-6">
          <Button 
            size="lg" 
            className="bg-[#403514] hover:bg-[#403514]/90 text-white font-medium px-8 py-3"
            onClick={onWaitlistClick}
          >
            Join Waitlist
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Reactions */}
        <EventReactions 
          eventId={event.id} 
          reactionCounts={reactionCounts} 
          userReactions={userReactions} 
          onReactionUpdate={onReactionUpdate} 
        />
        
        {/* Comments */}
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

export default UnifiedEventCard;
