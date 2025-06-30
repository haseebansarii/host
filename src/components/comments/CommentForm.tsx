
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface CommentFormProps {
  eventId: string;
  onCommentAdded: () => void;
}

const CommentForm = ({ eventId, onCommentAdded }: CommentFormProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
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
      onCommentAdded();
      toast({
        title: "Comment posted!",
        description: "Your comment has been added successfully.",
      });
    }
    setIsSubmitting(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="w-full space-y-2">
      <Input 
        placeholder="Share your thoughts about this event... (use @username to mention someone)" 
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
        className="w-full"
        onKeyPress={handleKeyPress}
      />
      <div className="flex justify-end">
        <Button 
          size="sm" 
          onClick={handleSubmit}
          disabled={!newComment.trim() || isSubmitting}
          className={`flex items-center space-x-1 ${
            newComment.trim() 
              ? 'bg-[#403514] text-[#E7B008] hover:bg-[#403514]/90' 
              : ''
          }`}
        >
          <Send className="w-4 h-4" />
          <span>{isSubmitting ? 'Posting...' : 'Post'}</span>
        </Button>
      </div>
    </div>
  );
};

export default CommentForm;
