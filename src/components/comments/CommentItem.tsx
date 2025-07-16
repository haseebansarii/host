
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Edit2, Trash2, Check, X, Reply, Pin, Flag } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import EnhancedCommentReactions from "./EnhancedCommentReactions";
import DeleteConfirmDialog from "./DeleteConfirmDialog";
import ReportButton from "./ReportButton";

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
  attachment_url?: string;
  attachment_name?: string;
}

interface CommentItemProps {
  comment: Comment;
  onEdit: () => void;
  onDelete: () => void;
  onReply: (commentId: string) => void;
  isReplying: boolean;
  isAdmin?: boolean;
}

const CommentItem = ({ comment, onEdit, onDelete, onReply, isReplying, isAdmin }: CommentItemProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState("");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                   day === 2 || day === 22 ? 'nd' : 
                   day === 3 || day === 23 ? 'rd' : 'th';
    const month = date.toLocaleString('default', { month: 'long' });
    const year = date.getFullYear();
    return `${day}${suffix} ${month}, ${year}`;
  };

  const processContent = (content: string) => {
    return content.replace(/@(\w+)/g, '<span class="text-primary font-medium">@$1</span>');
  };

  const handleEdit = async () => {
    if (!editContent.trim()) return;

    const { error } = await supabase
      .from('comments')
      .update({ 
        content: editContent.trim(),
        updated_at: new Date().toISOString()
      })
      .eq('id', comment.id);

    if (error) {
      console.error('Error editing comment:', error);
      toast({
        title: "Error",
        description: "Failed to edit comment. Please try again.",
        variant: "destructive",
      });
    } else {
      setIsEditing(false);
      setEditContent('');
      onEdit();
      toast({
        title: "Comment updated!",
        description: "Your comment has been edited successfully.",
      });
    }
  };

  const handleDelete = async () => {
    const { error } = await supabase
      .from('comments')
      .update({ is_deleted: true })
      .eq('id', comment.id);

    if (error) {
      console.error('Error deleting comment:', error);
      toast({
        title: "Error",
        description: "Failed to delete comment. Please try again.",
        variant: "destructive",
      });
    } else {
      onDelete();
      toast({
        title: "Comment deleted!",
        description: "Your comment has been removed.",
      });
    }
    setShowDeleteDialog(false);
  };

  const handlePin = async () => {
    const { error } = await supabase
      .from('comments')
      .update({ is_pinned: !comment.is_pinned })
      .eq('id', comment.id);

    if (error) {
      console.error('Error pinning comment:', error);
      toast({
        title: "Error",
        description: "Failed to pin comment. Please try again.",
        variant: "destructive",
      });
    } else {
      toast({
        title: comment.is_pinned ? "Comment unpinned!" : "Comment pinned!",
        description: comment.is_pinned ? "Comment has been unpinned." : "Comment has been pinned to the top.",
      });
    }
  };

  const handleFlag = async () => {
    const { error } = await supabase
      .from('comments')
      .update({ is_flagged: !comment.is_flagged })
      .eq('id', comment.id);

    if (error) {
      console.error('Error flagging comment:', error);
      toast({
        title: "Error",
        description: "Failed to flag comment. Please try again.",
        variant: "destructive",
      });
    } else {
      toast({
        title: comment.is_flagged ? "Comment unflagged!" : "Comment flagged!",
        description: comment.is_flagged ? "Comment has been unflagged." : "Comment has been flagged for review.",
      });
    }
  };

  const startEdit = () => {
    setIsEditing(true);
    setEditContent(comment.content);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditContent('');
  };

  return (
    <>
      <div className={`bg-muted/20 rounded-lg p-3 ${comment.is_pinned ? 'border-l-4 border-primary' : ''}`}>
        {comment.is_pinned && (
          <div className="flex items-center mb-2 text-xs text-primary">
            <Pin className="w-3 h-3 mr-1" />
            Pinned Comment
          </div>
        )}
        
        <div className="flex justify-between items-start mb-2">
          <span className="font-medium text-sm text-foreground">
            {comment.user_name || 'Anonymous'}
          </span>
          <div className="flex items-center space-x-2">
            <span className="text-xs text-muted-foreground">
              {formatDate(comment.created_at)}
              {comment.updated_at && comment.updated_at !== comment.created_at && (
                <span className="ml-1">(edited)</span>
              )}
            </span>
            <div className="flex space-x-1">
              {isAdmin && (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handlePin}
                    className={`h-6 w-6 p-0 ${comment.is_pinned ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                  >
                    <Pin className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleFlag}
                    className={`h-6 w-6 p-0 ${comment.is_flagged ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'}`}
                  >
                    <Flag className="w-3 h-3" />
                  </Button>
                </>
              )}
              {(user?.id === comment.user_id || isAdmin) && (
                <>
                  {user?.id === comment.user_id && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={startEdit}
                      className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                    >
                      <Edit2 className="w-3 h-3" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowDeleteDialog(true)}
                    className="h-6 w-6 p-0 text-muted-foreground hover:text-red-500"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
        
        {isEditing ? (
          <div className="space-y-2">
            <Input
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="w-full"
            />
            <div className="flex justify-end space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={cancelEdit}
                className="h-7 px-2"
              >
                <X className="w-3 h-3 mr-1" />
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleEdit}
                className="h-7 px-2"
              >
                <Check className="w-3 h-3 mr-1" />
                Save
              </Button>
            </div>
          </div>
        ) : (
          <>
            <p 
              className="text-foreground text-sm mb-2"
              dangerouslySetInnerHTML={{ __html: processContent(comment.content) }}
            />
            
            {/* Display attached image if present */}
            {comment.attachment_url && (
              <div className="mb-3">
                <img 
                  src={comment.attachment_url} 
                  alt={comment.attachment_name || "Shared image"} 
                  className="max-w-full h-auto rounded-lg border border-border max-h-96 object-cover"
                />
              </div>
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onReply(comment.id)}
                  className="text-xs text-muted-foreground hover:text-foreground p-0 h-auto"
                >
                  <Reply className="w-3 h-3 mr-1" />
                  Reply
                </Button>
                <EnhancedCommentReactions commentId={comment.id} />
                <ReportButton commentId={comment.id} contentType="comment" />
              </div>
            </div>
          </>
        )}
      </div>

      <DeleteConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={handleDelete}
        className="bg-[#371E1E]"
        titleClassName="text-[#BA1F1F] flex items-center"
        titleIcon={<Trash2 className="w-4 h-4 mr-2" />}
        cancelClassName="border-[#BA1F1F] text-[#BA1F1F]"
        confirmClassName="bg-[#BA1F1F] hover:bg-[#BA1F1F]/90 text-white"
        confirmIcon={<Trash2 className="w-4 h-4 mr-2" />}
      />
    </>
  );
};

export default CommentItem;
