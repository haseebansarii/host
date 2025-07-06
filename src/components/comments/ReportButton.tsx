import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Flag } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface ReportButtonProps {
  commentId?: string;
  replyId?: string;
  contentType: 'comment' | 'reply';
}

const ReportButton = ({ commentId, replyId, contentType }: ReportButtonProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReport = async () => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to report content.",
        variant: "destructive",
      });
      return;
    }

    if (!reason.trim()) {
      toast({
        title: "Please provide a reason",
        description: "Tell us why you're reporting this content.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Flag the content in the database
      const tableName = contentType === 'comment' ? 'comments' : 'comment_replies';
      const idField = contentType === 'comment' ? commentId : replyId;
      
      const { error } = await supabase
        .from(tableName)
        .update({ is_flagged: true })
        .eq('id', idField);

      if (error) throw error;

      toast({
        title: "Content reported",
        description: "Thank you for helping keep our community safe. Our moderators will review this content.",
      });

      setIsOpen(false);
      setReason("");
    } catch (error) {
      console.error('Error reporting content:', error);
      toast({
        title: "Error",
        description: "Failed to report content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) return null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs text-muted-foreground hover:text-red-500 p-0 h-auto"
        >
          <Flag className="w-3 h-3 mr-1" />
          Report
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Report Content</DialogTitle>
          <DialogDescription>
            Help us keep the community safe by reporting inappropriate content.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="reason">
              Why are you reporting this {contentType}?
            </Label>
            <Textarea
              id="reason"
              placeholder="Please describe why this content violates our community guidelines..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="min-h-[100px]"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleReport} 
            disabled={isSubmitting || !reason.trim()}
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            {isSubmitting ? 'Reporting...' : 'Report Content'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ReportButton;