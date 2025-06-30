
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Edit2, Trash2, Check, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import CommentReactions from "@/components/CommentReactions";

interface CommentReply {
  id: string;
  content: string;
  created_at: string;
  updated_at?: string;
  user_id: string;
  parent_comment_id: string;
  user_name?: string;
  is_deleted?: boolean;
}

interface CommentReplyItemProps {
  reply: CommentReply;
  onEdit: (replyId: string, content: string) => void;
  onDelete: (replyId: string) => void;
}

const CommentReplyItem = ({ reply, onEdit, onDelete }: CommentReplyItemProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState("");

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
      .from('comment_replies')
      .update({ 
        content: editContent.trim(),
        updated_at: new Date().toISOString()
      })
      .eq('id', reply.id);

    if (error) {
      console.error('Error editing reply:', error);
      toast({
        title: "Error",
        description: "Failed to edit reply. Please try again.",
        variant: "destructive",
      });
    } else {
      setIsEditing(false);
      setEditContent('');
      onEdit(reply.id, editContent.trim());
      toast({
        title: "Reply updated!",
        description: "Your reply has been edited successfully.",
      });
    }
  };

  const handleDelete = async () => {
    const { error } = await supabase
      .from('comment_replies')
      .update({ is_deleted: true })
      .eq('id', reply.id);

    if (error) {
      console.error('Error deleting reply:', error);
      toast({
        title: "Error",
        description: "Failed to delete reply. Please try again.",
        variant: "destructive",
      });
    } else {
      onDelete(reply.id);
      toast({
        title: "Reply deleted!",
        description: "Your reply has been removed.",
      });
    }
  };

  const startEdit = () => {
    setIsEditing(true);
    setEditContent(reply.content);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditContent('');
  };

  return (
    <div className="ml-6 bg-muted/10 rounded-lg p-3">
      <div className="flex justify-between items-start mb-2">
        <span className="font-medium text-sm text-foreground">
          {reply.user_name || 'Anonymous'}
        </span>
        <div className="flex items-center space-x-2">
          <span className="text-xs text-muted-foreground">
            {formatDate(reply.created_at)}
            {reply.updated_at && reply.updated_at !== reply.created_at && (
              <span className="ml-1">(edited)</span>
            )}
          </span>
          {user?.id === reply.user_id && (
            <div className="flex space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={startEdit}
                className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
              >
                <Edit2 className="w-3 h-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDelete}
                className="h-6 w-6 p-0 text-muted-foreground hover:text-red-500"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          )}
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
            dangerouslySetInnerHTML={{ __html: processContent(reply.content) }}
          />
          <CommentReactions replyId={reply.id} />
        </>
      )}
    </div>
  );
};

export default CommentReplyItem;
