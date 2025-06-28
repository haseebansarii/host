import { MessageCircle, Send } from "lucide-react";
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

  const fetchComments = async () => {
    try {
      const { data, error } = await supabase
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

      // Fetch user profiles separately to avoid relation issues
      const userIds = [...new Set(data?.map(comment => comment.user_id) || [])];
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, full_name')
        .in('id', userIds);

      const commentsWithProfiles = data?.map(comment => ({
        ...comment,
        profiles: profiles?.find(profile => profile.id === comment.user_id) || { full_name: 'Anonymous' }
      })) || [];

      setComments(commentsWithProfiles);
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
          {/* Show existing comments first */}
          {comments.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Comments ({comments.length})</h4>
              {comments.map((comment) => (
                <div key={comment.id} className="bg-muted/20 rounded-lg p-3">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium text-sm text-foreground">
                      {comment.profiles?.full_name || 'Anonymous'}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(comment.created_at)}
                    </span>
                  </div>
                  <p className="text-foreground text-sm">{comment.content}</p>
                </div>
              ))}
            </div>
          )}
          
          {/* Comment input box moved below existing comments */}
          <div className="flex flex-col space-y-2 mt-6">
            <Textarea 
              placeholder="Share your thoughts about this event..." 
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
