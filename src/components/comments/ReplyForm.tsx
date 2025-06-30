
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Comment {
  id: string;
  user_id: string;
}

interface ReplyFormProps {
  parentComment: Comment;
  eventId: string;
  onReplyAdded: () => void;
  onCancel: () => void;
}

const ReplyForm = ({ parentComment, eventId, onReplyAdded, onCancel }: ReplyFormProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [replyContent, setReplyContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!user || !replyContent.trim()) return;

    // Auto-tag functionality - add @mention if not already present
    let finalContent = replyContent.trim();
    if (parentComment.user_id !== user.id) {
      if (!finalContent.includes('@')) {
        finalContent = `@User ${finalContent}`;
      }
    }

    setIsSubmitting(true);
    const { error } = await supabase
      .from('comment_replies')
      .insert({
        user_id: user.id,
        event_id: eventId,
        content: finalContent,
        parent_comment_id: parentComment.id,
      });

    if (error) {
      console.error('Error adding reply:', error);
      toast({
        title: "Error",
        description: "Failed to post reply. Please try again.",
        variant: "destructive",
      });
    } else {
      setReplyContent('');
      onReplyAdded();
      toast({
        title: "Reply posted!",
        description: "Your reply has been added successfully.",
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
    <div className="ml-6 space-y-2">
      <Input 
        placeholder="Write your reply... (use @username to mention someone)"
        value={replyContent}
        onChange={(e) => setReplyContent(e.target.value)}
        className="w-full"
        onKeyPress={handleKeyPress}
      />
      <div className="flex justify-end space-x-2">
        <Button 
          variant="outline"
          size="sm" 
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button 
          size="sm" 
          onClick={handleSubmit}
          disabled={!replyContent.trim() || isSubmitting}
          className="flex items-center space-x-1"
        >
          <Send className="w-4 h-4" />
          <span>{isSubmitting ? 'Posting...' : 'Reply'}</span>
        </Button>
      </div>
    </div>
  );
};

export default ReplyForm;
