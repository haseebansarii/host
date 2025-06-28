
import { MessageCircle, Send, Reply, AtSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface CommentCounts {
  [eventId: string]: number;
}

interface Comment {
  id: string;
  content: string;
  created_at: string;
  user_id: string;
  profiles?: {
    full_name: string;
  };
  replies?: CommentReply[];
}

interface CommentReply {
  id: string;
  content: string;
  created_at: string;
  user_id: string;
  profiles?: {
    full_name: string;
  };
}

interface EventCommentsProps {
  eventId: string;
  commentCounts: CommentCounts;
  onCommentUpdate: () => void;
}

const EventComments = ({ eventId, commentCounts, onCommentUpdate }: EventCommentsProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [replyToComment, setReplyToComment] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');

  const fetchComments = async () => {
    try {
      const { data: commentsData, error } = await supabase
        .from('comments')
        .select(`
          id,
          content,
          created_at,
          user_id
        `)
        .eq('event_id', eventId)
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching comments:', error);
        return;
      }

      // Fetch replies for each comment
      const { data: repliesData } = await supabase
        .from('comment_replies')
        .select(`
          id,
          content,
          created_at,
          user_id,
          parent_comment_id
        `)
        .eq('event_id', eventId)
        .order('created_at', { ascending: true });

      // Fetch user profiles
      const userIds = [
        ...new Set([
          ...(commentsData?.map(comment => comment.user_id) || []),
          ...(repliesData?.map(reply => reply.user_id) || [])
        ])
      ];
      
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, full_name')
        .in('id', userIds);

      // Combine comments with their replies
      const commentsWithReplies = commentsData?.map(comment => ({
        ...comment,
        profiles: profiles?.find(profile => profile.id === comment.user_id) || { full_name: 'Anonymous' },
        replies: repliesData?.filter(reply => reply.parent_comment_id === comment.id).map(reply => ({
          ...reply,
          profiles: profiles?.find(profile => profile.id === reply.user_id) || { full_name: 'Anonymous' }
        })) || []
      })) || [];

      setComments(commentsWithReplies);
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [eventId]);

  const handleCommentSubmit = async () => {
    if (!user || !newComment.trim()) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('comments')
        .insert({
          user_id: user.id,
          event_id: eventId,
          content: newComment.trim(),
        });

      if (error) throw error;

      setNewComment('');
      onCommentUpdate();
      fetchComments();
      toast({
        title: "Comment posted!",
        description: "Your comment has been added successfully.",
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      toast({
        title: "Error",
        description: "Failed to post comment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReplySubmit = async (commentId: string) => {
    if (!user || !replyContent.trim()) return;

    try {
      const { error } = await supabase
        .from('comment_replies')
        .insert({
          user_id: user.id,
          event_id: eventId,
          parent_comment_id: commentId,
          content: replyContent.trim(),
        });

      if (error) throw error;

      setReplyContent('');
      setReplyToComment(null);
      fetchComments();
      toast({
        title: "Reply posted!",
        description: "Your reply has been added successfully.",
      });
    } catch (error) {
      console.error('Error adding reply:', error);
      toast({
        title: "Error",
        description: "Failed to post reply. Please try again.",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString('en-GB', { month: 'long' });
    const year = date.getFullYear();
    
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' :
                   day === 2 || day === 22 ? 'nd' :
                   day === 3 || day === 23 ? 'rd' : 'th';
    
    return `${day}${suffix} ${month} ${year}`;
  };

  return (
    <div className="border-t border-border pt-4">
      {user ? (
        <div className="space-y-4">
          {/* Show existing comments with replies */}
          {comments.length > 0 && (
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Comments ({comments.length})</h4>
              {comments.map((comment) => (
                <div key={comment.id} className="space-y-3">
                  <div className="bg-muted/20 rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-sm text-foreground">
                        {comment.profiles?.full_name || 'Anonymous'}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(comment.created_at)}
                      </span>
                    </div>
                    <p className="text-foreground text-sm mb-2">{comment.content}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setReplyToComment(comment.id)}
                      className="text-xs text-muted-foreground hover:text-foreground"
                    >
                      <Reply className="w-3 h-3 mr-1" />
                      Reply
                    </Button>
                  </div>

                  {/* Replies */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="ml-6 space-y-2">
                      {comment.replies.map((reply) => (
                        <div key={reply.id} className="bg-muted/10 rounded-lg p-3">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-medium text-sm text-foreground">
                              {reply.profiles?.full_name || 'Anonymous'}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {formatDate(reply.created_at)}
                            </span>
                          </div>
                          <p className="text-foreground text-sm">{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply input */}
                  {replyToComment === comment.id && (
                    <div className="ml-6 space-y-2">
                      <Textarea
                        placeholder="Write a reply..."
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        className="w-full min-h-[60px] resize-none"
                      />
                      <div className="flex justify-end space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setReplyToComment(null);
                            setReplyContent('');
                          }}
                        >
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleReplySubmit(comment.id)}
                          disabled={!replyContent.trim()}
                        >
                          Reply
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          
          {/* Comment input box moved below existing comments */}
          <div className="flex flex-col space-y-2 mt-6">
            <Textarea 
              placeholder="Share your thoughts about this event... (use @ to mention users)"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full min-h-[80px] resize-none"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleCommentSubmit();
                }
              }}
            />
            <div className="flex justify-end">
              <Button 
                size="sm" 
                onClick={handleCommentSubmit}
                disabled={!newComment.trim() || isSubmitting}
                className="flex items-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Posting...' : 'Post'}</span>
              </Button>
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground">
            Join the discussion with other paranormal enthusiasts!
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">{commentCounts[eventId] || 0} comments</span>
            </div>
          </div>
          <div className="bg-muted/20 rounded-lg p-4 text-center">
            <p className="text-muted-foreground text-sm">
              Please <Button variant="link" className="p-0 h-auto text-primary" onClick={() => window.location.href = '/login'}>log in</Button> to leave comments and reactions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventComments;
