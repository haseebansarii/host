
import { useAuth } from "@/hooks/useAuth";
import CommentsSection from "./comments/CommentsSection";
import GuestCommentsView from "./comments/GuestCommentsView";

interface CommentCounts {
  [eventId: string]: number;
}

interface EventCommentsProps {
  eventId: string;
  commentCounts: CommentCounts;
  onCommentUpdate: () => void;
  eventLocation?: string;
  reactionCount?: number;
}

const EventComments = ({ 
  eventId, 
  commentCounts, 
  onCommentUpdate, 
  eventLocation,
  reactionCount = 0 
}: EventCommentsProps) => {
  const { user } = useAuth();

  return (
    <div className="border-t border-border pt-4">
      {user ? (
        <CommentsSection
          eventId={eventId}
          onCommentUpdate={onCommentUpdate}
          reactionCount={reactionCount}
        />
      ) : (
        <GuestCommentsView
          commentCount={commentCounts[eventId] || 0}
          reactionCount={reactionCount}
        />
      )}
    </div>
  );
};

export default EventComments;
