
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Camera, Send } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import PhotoUpload from "./PhotoUpload";

interface CommentFormProps {
  eventId: string;
  onCommentAdded: () => void;
}

const CommentForm = ({ eventId, onCommentAdded }: CommentFormProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPhotoUpload, setShowPhotoUpload] = useState(false);
  const [attachmentUrl, setAttachmentUrl] = useState<string | null>(null);
  const [attachmentName, setAttachmentName] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim() && !attachmentUrl) {
      toast({
        title: "Please add some content",
        description: "Write a comment or upload a photo to share.",
        variant: "destructive",
      });
      return;
    }

    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to post comments.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      console.log('Posting comment for event:', eventId, 'by user:', user.id);
      
      const { error } = await supabase
        .from('comments')
        .insert({
          event_id: eventId,
          user_id: user.id,
          content: content.trim() || "Photo shared",
          attachment_url: attachmentUrl,
          attachment_name: attachmentName,
        });

      if (error) {
        console.error('Error posting comment:', error);
        throw error;
      }

      console.log('Comment posted successfully');
      setContent("");
      setAttachmentUrl(null);
      setAttachmentName(null);
      setShowPhotoUpload(false);
      onCommentAdded();

      toast({
        title: "Comment posted!",
        description: "Your comment has been added to the discussion.",
      });
    } catch (error) {
      console.error('Error posting comment:', error);
      toast({
        title: "Error posting comment",
        description: "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhotoUpload = (url: string, name: string) => {
    setAttachmentUrl(url);
    setAttachmentName(name);
    setShowPhotoUpload(false);
  };

  if (!user) return null;

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Share your thoughts about this event..."
        className="min-h-[80px] resize-none"
      />
      
      {showPhotoUpload && (
        <PhotoUpload 
          onPhotoUpload={handlePhotoUpload}
          onCancel={() => setShowPhotoUpload(false)}
        />
      )}
      
      {attachmentUrl && (
        <div className="relative">
          <img 
            src={attachmentUrl} 
            alt="Uploaded photo" 
            className="w-32 h-32 object-cover rounded-lg"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setAttachmentUrl(null);
              setAttachmentName(null);
            }}
            className="absolute top-1 right-1 p-1 h-auto bg-black/50 hover:bg-black/70 text-white"
          >
            ×
          </Button>
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setShowPhotoUpload(!showPhotoUpload)}
          className="text-muted-foreground hover:text-foreground"
        >
          <Camera className="w-4 h-4 mr-2" />
          {showPhotoUpload ? 'Cancel Photo' : 'Add Photo'}
        </Button>
        
        <Button 
          type="submit" 
          disabled={isSubmitting || (!content.trim() && !attachmentUrl)}
          size="sm"
          className={`transition-all duration-200 ${
            (content.trim() || attachmentUrl)
              ? 'bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008] border-[#403514]' 
              : 'bg-white hover:bg-gray-50 text-gray-500 border border-gray-200'
          }`}
        >
          <Send className="w-4 h-4 mr-2" />
          {isSubmitting ? 'Posting...' : 'Post'}
        </Button>
      </div>
    </form>
  );
};

export default CommentForm;
