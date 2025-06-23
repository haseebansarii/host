
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface CommentCounts {
  [eventId: string]: number;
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

  const handleCommentSubmit = async () => {
    if (!user || !newComment.trim()) return;

    setIsSubmitting(true);
    const { error } = await supabase
      .from('comments')
      .insert({
        user_id: user.id,
        event_id: eventId,
        content: newComment.trim(),
      });

    if (error) {
      console.error('Error adding comment:', error);
      toast({
        title: "Error",
        description: "Failed to post comment. Please try again.",
        variant: "destructive",
      });
    } else {
      setNewComment('');
      onCommentUpdate();
      toast({
        title: "Comment posted!",
        description: "Your comment has been added successfully.",
      });
    }
    setIsSubmitting(false);
  };

  return (
    <div className="border-t border-border pt-4">
      {user ? (
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Input 
              placeholder="Share your thoughts about this event..." 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleCommentSubmit();
                }
              }}
            />
            <Button 
              size="sm" 
              onClick={handleCommentSubmit}
              disabled={!newComment.trim() || isSubmitting}
            >
              {isSubmitting ? 'Posting...' : 'Post'}
            </Button>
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
