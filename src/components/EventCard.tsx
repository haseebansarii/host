import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import EventReactions from "./EventReactions";
import FacebookStyleComments from "./comments/FacebookStyleComments";
import EventFollowButton from "./EventFollowButton";
import { MapPin, Calendar, Moon, ShoppingBag } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  start_date?: string;
  end_date?: string;
  status?: string;
  price?: number;
  currency?: string;
}
interface ReactionCounts {
  [eventId: string]: {
    heart: number;
    ghost: number;
    flame: number;
    interested: number;
    going: number;
  };
}
interface UserReactions {
  [eventId: string]: {
    heart: boolean;
    ghost: boolean;
    flame: boolean;
    interested: boolean;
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
  const {
    user
  } = useAuth();
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : day === 2 || day === 22 ? 'nd' : day === 3 || day === 23 ? 'rd' : 'th';
    const month = date.toLocaleString('en-AU', {
      month: 'long'
    });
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

  const getEventBadge = () => {
    switch (event.status) {
      case 'live_online':
        return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">Live Online</Badge>;
      case 'locked_in':
        return <Badge variant="secondary" className="bg-[#48221A] text-[#F4321A]">Planning</Badge>;
      case 'eoi':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">Expression of Interest</Badge>;
      default:
        return <Badge variant="secondary">Not Yet Open</Badge>;
    }
  };

  const canBook = () => {
    return event.status === 'live_online' || event.status === 'locked_in';
  };

  const formatPrice = () => {
    if (!event.price) return '';
    const currency = event.currency || 'AUD';
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: currency
    }).format(event.price);
  };
  return <Card className="bg-card border-border animate-fade-in-up">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-3">
              <CardTitle className="text-2xl text-foreground">{event.title}</CardTitle>
              {getEventBadge()}
            </div>
            
            {/* Horizontal metadata row */}
            <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm mb-2">
              {/* Location */}
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{event.location}</span>
              </div>
              
              {/* Date */}
              {event.start_date && <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{formatDate(event.start_date)}</span>
                </div>}
              
              {/* Duration */}
              {event.start_date && event.end_date && <div className="flex items-center">
                  <Moon className="w-4 h-4 mr-1" />
                   <span>{calculateNights(event.start_date, event.end_date)} nights</span>
                 </div>}

               {/* Price */}
               {event.price && <div className="flex items-center font-semibold text-primary">
                   <span>{formatPrice()}</span>
                 </div>}
            </div>
          </div>
          
          <EventFollowButton eventId={event.id} />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Event Description */}
        {event.description && (
          <p className="text-muted-foreground">{event.description}</p>
        )}

        {/* Booking Button */}
        <div className="flex justify-center">
          {canBook() ? (
            <Link to={`/event/${event.id}`}>
              <Button 
                size="lg"
                className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008] font-semibold px-8 py-3"
              >
                <svg className="w-5 h-5 mr-2 fill-current" viewBox="0 0 20 20">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                </svg>
                Book Now
              </Button>
            </Link>
          ) : (
            <Button 
              size="lg"
              disabled
              variant="outline"
              className="px-8 py-3 opacity-60 cursor-not-allowed"
            >
              {event.status === 'eoi' ? 'Expression of Interest Only' : 'Not Yet Open'}
            </Button>
          )}
        </div>
        
        <EventReactions eventId={event.id} reactionCounts={reactionCounts} userReactions={userReactions} onReactionUpdate={onReactionUpdate} />
        
        <FacebookStyleComments eventId={event.id} onCommentUpdate={onCommentUpdate} reactionCount={getTotalReactions()} />
      </CardContent>
    </Card>;
};
export default EventCard;