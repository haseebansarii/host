import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Alert } from "@/components/ui/alert";
import { Heart, MessageCircle, Share, MoreHorizontal, Camera, Send, Trash2, Edit, X } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

interface CommentReaction {
  id: string;
  user_id: string;
  comment_id?: string;
  reply_id?: string;
  reaction_type: string;
}

interface FacebookStyleCommentsProps {
  eventId: string;
  onCommentUpdate: () => void;
  reactionCount: number;
}

const FacebookStyleComments = ({ eventId, onCommentUpdate, reactionCount }: FacebookStyleCommentsProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [comments, setComments] = useState<Comment[]>([]);
  const [replies, setReplies] = useState<CommentReply[]>([]);
  const [commentReactions, setCommentReactions] = useState<CommentReaction[]>([]);
  const [newComment, setNewComment] = useState("");
  const [replyText, setReplyText] = useState<{[key: string]: string}>({});
  const [showReplyBox, setShowReplyBox] = useState<{[key: string]: boolean}>({});
  const [editingComment, setEditingComment] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchComments();
      fetchReplies();
      fetchCommentReactions();
    }
  }, [eventId, user]);

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select(`
        id, content, created_at, updated_at, user_id, is_deleted, is_pinned, is_flagged, 
        attachment_url, attachment_name
      `)
      .eq('event_id', eventId)
      .order('is_pinned', { ascending: false })
      .order('created_at', { ascending: true });

    if (!error && data) {
      // Get user names for comments
      const userIds = [...new Set(data.map(c => c.user_id))];
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, full_name')
        .in('id', userIds);

      const commentsWithNames = data.map(comment => ({
        ...comment,
        user_name: profiles?.find(p => p.id === comment.user_id)?.full_name || 'Anonymous'
      }));

      setComments(commentsWithNames);
    }
  };

  const fetchReplies = async () => {
    const { data, error } = await supabase
      .from('comment_replies')
      .select('*')
      .eq('event_id', eventId)
      .order('created_at', { ascending: true });

    if (!error && data) {
      // Get user names for replies
      const userIds = [...new Set(data.map(r => r.user_id))];
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, full_name')
        .in('id', userIds);

      const repliesWithNames = data.map(reply => ({
        ...reply,
        user_name: profiles?.find(p => p.id === reply.user_id)?.full_name || 'Anonymous'
      }));

      setReplies(repliesWithNames);
    }
  };

  const fetchCommentReactions = async () => {
    const { data, error } = await supabase
      .from('comment_reactions')
      .select('*');

    if (!error && data) {
      setCommentReactions(data);
    }
  };

  const handleImageUpload = async (file: File, commentId?: string) => {
    if (!user) return null;

    setUploadingImage(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('event-images')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('event-images')
        .getPublicUrl(fileName);

      return publicUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      toast({
        title: "Upload failed",
        description: "Failed to upload image. Please try again.",
        variant: "destructive",
      });
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  const handleAddComment = async () => {
    if (!user || !newComment.trim()) return;

    try {
      const { error } = await supabase
        .from('comments')
        .insert({
          user_id: user.id,
          event_id: eventId,
          content: newComment.trim(),
        });

      if (error) throw error;

      setNewComment("");
      fetchComments();
      onCommentUpdate();
      
      toast({
        title: "Comment added",
        description: "Your comment has been posted successfully.",
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      toast({
        title: "Failed to post comment",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleAddReply = async (commentId: string) => {
    if (!user || !replyText[commentId]?.trim()) return;

    try {
      const { error } = await supabase
        .from('comment_replies')
        .insert({
          user_id: user.id,
          event_id: eventId,
          parent_comment_id: commentId,
          content: replyText[commentId].trim(),
        });

      if (error) throw error;

      setReplyText(prev => ({ ...prev, [commentId]: "" }));
      setShowReplyBox(prev => ({ ...prev, [commentId]: false }));
      fetchReplies();
      onCommentUpdate();
    } catch (error) {
      console.error('Error adding reply:', error);
      toast({
        title: "Failed to post reply",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleReaction = async (type: 'heart' | 'like' | 'love', commentId?: string, replyId?: string) => {
    if (!user) return;

    try {
      // Check if user already reacted
      const existingReaction = commentReactions.find(r => 
        r.user_id === user.id && 
        r.comment_id === commentId && 
        r.reply_id === replyId &&
        r.reaction_type === type
      );

      if (existingReaction) {
        // Remove reaction
        await supabase
          .from('comment_reactions')
          .delete()
          .eq('id', existingReaction.id);
      } else {
        // Add reaction
        await supabase
          .from('comment_reactions')
          .insert({
            user_id: user.id,
            comment_id: commentId,
            reply_id: replyId,
            reaction_type: type,
          });
      }

      fetchCommentReactions();
    } catch (error) {
      console.error('Error handling reaction:', error);
    }
  };

  const getReactionCount = (commentId?: string, replyId?: string) => {
    return commentReactions.filter(r => 
      r.comment_id === commentId && r.reply_id === replyId
    ).length;
  };

  const hasUserReacted = (type: string, commentId?: string, replyId?: string) => {
    return commentReactions.some(r => 
      r.user_id === user?.id && 
      r.comment_id === commentId && 
      r.reply_id === replyId &&
      r.reaction_type === type
    );
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!user) return;

    try {
      await supabase
        .from('comments')
        .update({ is_deleted: true })
        .eq('id', commentId)
        .eq('user_id', user.id);

      fetchComments();
      onCommentUpdate();
      
      toast({
        title: "Comment deleted",
        description: "Your comment has been removed.",
      });
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  const startEdit = (comment: Comment) => {
    setEditingComment(comment.id);
    setEditText(comment.content);
  };

  const handleEditComment = async (commentId: string) => {
    if (!user || !editText.trim()) return;

    try {
      await supabase
        .from('comments')
        .update({ 
          content: editText.trim(),
          updated_at: new Date().toISOString()
        })
        .eq('id', commentId)
        .eq('user_id', user.id);

      setEditingComment(null);
      setEditText("");
      fetchComments();
      
      toast({
        title: "Comment updated",
        description: "Your comment has been edited successfully.",
      });
    } catch (error) {
      console.error('Error editing comment:', error);
    }
  };

  const visibleComments = comments.filter(c => !c.is_deleted);

  // Show login prompt for non-logged-in users
  if (!user) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-4 text-sm text-muted-foreground border-b border-border pb-3">
          <span className="flex items-center gap-1">
            <Heart className="w-4 h-4" />
            {reactionCount} reactions
          </span>
        </div>
        <div className="text-center py-8 text-muted-foreground">
          <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>Please log in to view and post comments</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Activity Summary */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground border-b border-border pb-3">
        <span className="flex items-center gap-1">
          <Heart className="w-4 h-4" />
          {reactionCount} reactions
        </span>
        <span className="flex items-center gap-1">
          <MessageCircle className="w-4 h-4" />
          {visibleComments.length} comments
        </span>
      </div>

      {/* Comment Input */}
      {user && (
        <div className="flex gap-3 p-4 bg-muted/30 rounded-lg">
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
              {user.email?.charAt(0).toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-3">
            <Textarea
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-[80px] resize-none border-none bg-background"
            />
            <div className="flex items-center justify-between">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    handleImageUpload(file);
                  }
                }}
                className="hidden"
                id="comment-image-upload"
              />
              <label htmlFor="comment-image-upload">
                <Button variant="ghost" size="sm" disabled={uploadingImage}>
                  <Camera className="w-4 h-4 mr-1" />
                  Photo
                </Button>
              </label>
              <Button 
                onClick={handleAddComment}
                disabled={!newComment.trim() || uploadingImage}
                size="sm"
                style={{
                  backgroundColor: 'hsl(var(--dark-yellow))',
                  color: 'hsl(var(--bright-yellow))',
                }}
                className="hover:opacity-90 transition-opacity"
              >
                <Send className="w-4 h-4 mr-1" />
                Comment
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {visibleComments.map((comment) => (
          <div key={comment.id} className="space-y-3">
            {/* Main Comment */}
            <div className="flex gap-3">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                  {comment.user_name?.charAt(0).toUpperCase() || 'A'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <div className="bg-muted/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-sm">{comment.user_name}</h4>
                    {user?.id === comment.user_id && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                            <MoreHorizontal className="w-3 h-3" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => startEdit(comment)}>
                            <Edit className="w-3 h-3 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => setDeleteConfirmId(comment.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="w-3 h-3 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </div>
                  
                  {editingComment === comment.id ? (
                    <div className="space-y-2">
                      <Textarea
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="min-h-[60px]"
                      />
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          onClick={() => handleEditComment(comment.id)}
                          style={{
                            backgroundColor: 'hsl(var(--dark-yellow))',
                            color: 'hsl(var(--bright-yellow))',
                          }}
                          className="hover:opacity-90 transition-opacity"
                        >
                          <Send className="w-3 h-3 mr-1" />
                          Save Changes
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => {
                            setEditingComment(null);
                            setEditText("");
                          }}
                        >
                          <X className="w-3 h-3 mr-1" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm">{comment.content}</p>
                  )}
                  
                  {comment.attachment_url && (
                    <img 
                      src={comment.attachment_url} 
                      alt="Comment attachment" 
                      className="mt-2 max-w-xs rounded-lg"
                    />
                  )}
                </div>
                
                {/* Comment Actions */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{formatDistanceToNow(new Date(comment.created_at))} ago</span>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={`h-6 px-2 ${hasUserReacted('heart', comment.id) ? 'text-red-500' : ''}`}
                    onClick={() => handleReaction('heart', comment.id)}
                  >
                    <Heart className={`w-3 h-3 mr-1 ${hasUserReacted('heart', comment.id) ? 'fill-current' : ''}`} />
                    {getReactionCount(comment.id) || 'Like'}
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-6 px-2"
                    onClick={() => setShowReplyBox(prev => ({ 
                      ...prev, 
                      [comment.id]: !prev[comment.id] 
                    }))}
                  >
                    <MessageCircle className="w-3 h-3 mr-1" />
                    Reply
                  </Button>
                </div>

                {/* Reply Box */}
                {showReplyBox[comment.id] && user && (
                  <div className="flex gap-2 mt-2">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {user.email?.charAt(0).toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 flex gap-2">
                      <Textarea
                        placeholder="Write a reply..."
                        value={replyText[comment.id] || ""}
                        onChange={(e) => setReplyText(prev => ({ 
                          ...prev, 
                          [comment.id]: e.target.value 
                        }))}
                        className="min-h-[60px] text-sm"
                      />
                      <div className="flex gap-2">
                        <Button 
                          size="sm"
                          onClick={() => handleAddReply(comment.id)}
                          disabled={!replyText[comment.id]?.trim()}
                          style={{
                            backgroundColor: 'hsl(var(--dark-yellow))',
                            color: 'hsl(var(--bright-yellow))',
                          }}
                          className="hover:opacity-90 transition-opacity"
                        >
                          <MessageCircle className="w-3 h-3 mr-1" />
                          Reply
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setShowReplyBox(prev => ({ 
                            ...prev, 
                            [comment.id]: false 
                          }))}
                        >
                          <X className="w-3 h-3 mr-1" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Replies */}
                {replies
                  .filter(reply => reply.parent_comment_id === comment.id && !reply.is_deleted)
                  .map((reply) => (
                    <div key={reply.id} className="flex gap-3 ml-6">
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                          {reply.user_name?.charAt(0).toUpperCase() || 'A'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <div className="bg-muted/50 rounded-lg p-2">
                          <div className="flex items-center justify-between mb-1">
                            <h5 className="font-semibold text-xs">{reply.user_name}</h5>
                          </div>
                          <p className="text-xs">{reply.content}</p>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>{formatDistanceToNow(new Date(reply.created_at))} ago</span>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className={`h-5 px-1 ${hasUserReacted('heart', undefined, reply.id) ? 'text-red-500' : ''}`}
                            onClick={() => handleReaction('heart', undefined, reply.id)}
                          >
                            <Heart className={`w-3 h-3 mr-1 ${hasUserReacted('heart', undefined, reply.id) ? 'fill-current' : ''}`} />
                            {getReactionCount(undefined, reply.id) || 'Like'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 max-w-sm mx-4">
            <h3 className="text-lg font-semibold mb-2">Delete Comment</h3>
            <p className="text-muted-foreground mb-4">
              Are you sure you want to delete this comment? This action cannot be undone.
            </p>
            <div className="flex gap-2 justify-end">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setDeleteConfirmId(null)}
              >
                Cancel
              </Button>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => {
                  handleDeleteComment(deleteConfirmId);
                  setDeleteConfirmId(null);
                }}
              >
                <Trash2 className="w-3 h-3 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacebookStyleComments;