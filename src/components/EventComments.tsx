
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import CommentItem from "./comments/CommentItem";
import CommentReplyItem from "./comments/CommentReplyItem";
import CommentForm from "./comments/CommentForm";
import ReplyForm from "./comments/ReplyForm";
import ActivitySummary from "./comments/ActivitySummary";

interface CommentCounts {
  [eventId: string]: number;
}

interface Comment {
  id: string;
  content: string;
  created_at: string;
  updated_at?: string;
  user_id: string;
  user_name?: string;
  is_deleted?: boolean;
  is_pinned?: boolean;
  is_flagged?: boolean;
}

interface CommentReply {
  id: string;
  content: string;
  created_at: string;
  updated_at?: string;
  user_id: string;
  parent_comment_id: string;
  user_name?: string;
  is_deleted?: boolean;
  is_flagged?: boolean;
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
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [replies, setReplies] = useState<CommentReply[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user) {
      fetchComments();
      fetchReplies();
      checkAdminStatus();
    }
  }, [eventId, user]);

  const checkAdminStatus = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from('profiles')
      .select('is_admin')
      .eq('id', user.id)
      .single();
    if (!error && data) {
      setIsAdmin(data.is_admin || false);
    }
  };

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('id, content, created_at, updated_at, user_id, is_deleted, is_pinned, is_flagged')
      .eq('event_id', eventId)
      .order('is_pinned', { ascending: false })
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching comments:', error);
    } else {
      setComments(data || []);
    }
  };

  const fetchReplies = async () => {
    const { data, error } = await supabase
      .from('comment_replies')
      .select('id, content, created_at, updated_at, user_id, parent_comment_id, is_deleted, is_flagged')
      .eq('event_id', eventId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching replies:', error);
    } else {
      setReplies(data || []);
    }
  };

  const handleCommentAdded = () => {
    fetchComments();
    onCommentUpdate();
  };

  const handleReplyAdded = () => {
    fetchReplies();
    setReplyingTo(null);
    onCommentUpdate();
  };

  const handleCommentEdit = () => {
    fetchComments();
  };

  const handleCommentDelete = () => {
    fetchComments();
    onCommentUpdate();
  };

  const handleReplyEdit = () => {
    fetchReplies();
  };

  const handleReplyDelete = () => {
    fetchReplies();
    onCommentUpdate();
  };

  const getRepliesForComment = (commentId: string) => 
    replies.filter(reply => reply.parent_comment_id === commentId && !reply.is_deleted);

  const visibleComments = comments.filter(c => !c.is_deleted);
  const totalComments = visibleComments.length;

  const handleLoginClick = () => {
    // Use history.push or navigate to avoid blank screen
    const loginEvent = new CustomEvent('openLogin');
    window.dispatchEvent(loginEvent);
  };

  return (
    <div className="border-t border-border pt-4">
      {user ? (
        <div className="space-y-4">
          <ActivitySummary 
            reactionCount={reactionCount} 
            commentCount={totalComments} 
          />
          
          {visibleComments.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground text-left">Comments ({totalComments})</h4>
              {visibleComments.map(comment => (
                <div key={comment.id} className="space-y-2">
                  <CommentItem 
                    comment={comment} 
                    onEdit={handleCommentEdit} 
                    onDelete={handleCommentDelete} 
                    onReply={setReplyingTo} 
                    isReplying={replyingTo === comment.id} 
                    isAdmin={isAdmin} 
                  />
                  
                  {/* Replies */}
                  {getRepliesForComment(comment.id).map(reply => (
                    <CommentReplyItem 
                      key={reply.id} 
                      reply={reply} 
                      onEdit={handleReplyEdit} 
                      onDelete={handleReplyDelete} 
                      isAdmin={isAdmin} 
                    />
                  ))}
                  
                  {/* Reply form */}
                  {replyingTo === comment.id && (
                    <ReplyForm 
                      parentComment={comment} 
                      eventId={eventId} 
                      onReplyAdded={handleReplyAdded} 
                      onCancel={() => setReplyingTo(null)} 
                    />
                  )}
                </div>
              ))}
            </div>
          )}
          
          <CommentForm eventId={eventId} onCommentAdded={handleCommentAdded} />
          
          {/* Removed TaglineDisplay component */}
        </div>
      ) : (
        <div className="space-y-4">
          <ActivitySummary 
            reactionCount={reactionCount} 
            commentCount={totalComments} 
          />
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">{commentCounts[eventId] || 0} comments</span>
            </div>
          </div>
          <div className="bg-muted/20 rounded-lg p-4 text-center">
            <p className="text-muted-foreground text-sm">
              Please <Button 
                variant="link" 
                className="p-0 h-auto text-primary" 
                onClick={handleLoginClick}
              >log in</Button> to leave comments and reactions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventComments;
