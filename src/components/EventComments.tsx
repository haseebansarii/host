
import { MessageCircle, Send, Reply, Edit2, Trash2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect, useMemo } from "react";
import { useToast } from "@/hooks/use-toast";
import CommentReactions from "./CommentReactions";

interface CommentCounts {
  [eventId: string]: number;
}

interface Comment {
  id: string;
  content: string;
  created_at: string;
  updated_at?: string;
  user_id: string;
  user_name?: string;
  is_deleted?: boolean;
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
}

interface EventCommentsProps {
  eventId: string;
  commentCounts: CommentCounts;
  onCommentUpdate: () => void;
  eventLocation?: string;
}

const EventComments = ({ eventId, commentCounts, onCommentUpdate, eventLocation }: EventCommentsProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [newComment, setNewComment] = useState('');
  const [replyContent, setReplyContent] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [editingComment, setEditingComment] = useState<string | null>(null);
  const [editingReply, setEditingReply] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [replies, setReplies] = useState<CommentReply[]>([]);

  // Tagline pools for different events
  const taglinePools = {
    usa: [
      "Investigate America's darkest secrets, from haunted ships to ghost towns lost in time.",
      "Where the dead still whisper, sleep inside America's most haunted hotels.",
      "From desert cemeteries to abandoned opera houses, fear has many rooms.",
      "Experience the paranormal firsthand, if you dare to stay the night."
    ],
    tasmania: [
      "Australia's most haunted state, where echoes of the past never sleep.",
      "History clings to every stone, Tasmania hides what others fear.",
      "Haunted by stories long buried, uncover Tasmania's darker truth.",
      "Ghosts of convicts past still linger in the Tasmanian mist."
    ],
    default: [
      "Join the discussion with other paranormal enthusiasts!",
      "Share your supernatural experiences with fellow investigators.",
      "Connect with others who explore the unknown.",
      "Discuss the mysteries that await in the darkness."
    ]
  };

  // Randomly select a tagline based on event location
  const randomTagline = useMemo(() => {
    let pool = taglinePools.default;
    
    if (eventLocation?.toLowerCase().includes('usa') || eventLocation?.toLowerCase().includes('america') || eventLocation?.toLowerCase().includes('california') || eventLocation?.toLowerCase().includes('nevada')) {
      pool = taglinePools.usa;
    } else if (eventLocation?.toLowerCase().includes('tasmania') || eventLocation?.toLowerCase().includes('hobart') || eventLocation?.toLowerCase().includes('port arthur')) {
      pool = taglinePools.tasmania;
    }
    
    return pool[Math.floor(Math.random() * pool.length)];
  }, [eventLocation]);

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('id, content, created_at, updated_at, user_id, is_deleted')
      .eq('event_id', eventId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching comments:', error);
    } else {
      setComments(data || []);
    }
  };

  const fetchReplies = async () => {
    const { data, error } = await supabase
      .from('comment_replies')
      .select('id, content, created_at, updated_at, user_id, parent_comment_id, is_deleted')
      .eq('event_id', eventId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching replies:', error);
    } else {
      setReplies(data || []);
    }
  };

  useEffect(() => {
    if (user) {
      fetchComments();
      fetchReplies();
    }
  }, [eventId, user]);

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
    // Simple @ mention processing - highlight @username patterns
    return content.replace(/@(\w+)/g, '<span class="text-primary font-medium">@$1</span>');
  };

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
      fetchComments();
      toast({
        title: "Comment posted!",
        description: "Your comment has been added successfully.",
      });
    }
    setIsSubmitting(false);
  };

  const handleReplySubmit = async (parentId: string) => {
    if (!user || !replyContent.trim()) return;

    // Auto-tag functionality - get the parent comment author
    const parentComment = comments.find(c => c.id === parentId);
    let finalContent = replyContent.trim();
    
    if (parentComment && parentComment.user_id !== user.id) {
      // Add @mention if not already present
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
        parent_comment_id: parentId,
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
      setReplyingTo(null);
      onCommentUpdate();
      fetchReplies();
      toast({
        title: "Reply posted!",
        description: "Your reply has been added successfully.",
      });
    }
    setIsSubmitting(false);
  };

  const handleEditComment = async (commentId: string) => {
    if (!editContent.trim()) return;

    const { error } = await supabase
      .from('comments')
      .update({ 
        content: editContent.trim(),
        updated_at: new Date().toISOString()
      })
      .eq('id', commentId);

    if (error) {
      console.error('Error editing comment:', error);
      toast({
        title: "Error",
        description: "Failed to edit comment. Please try again.",
        variant: "destructive",
      });
    } else {
      setEditingComment(null);
      setEditContent('');
      fetchComments();
      toast({
        title: "Comment updated!",
        description: "Your comment has been edited successfully.",
      });
    }
  };

  const handleEditReply = async (replyId: string) => {
    if (!editContent.trim()) return;

    const { error } = await supabase
      .from('comment_replies')
      .update({ 
        content: editContent.trim(),
        updated_at: new Date().toISOString()
      })
      .eq('id', replyId);

    if (error) {
      console.error('Error editing reply:', error);
      toast({
        title: "Error",
        description: "Failed to edit reply. Please try again.",
        variant: "destructive",
      });
    } else {
      setEditingReply(null);
      setEditContent('');
      fetchReplies();
      toast({
        title: "Reply updated!",
        description: "Your reply has been edited successfully.",
      });
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    const { error } = await supabase
      .from('comments')
      .update({ is_deleted: true })
      .eq('id', commentId);

    if (error) {
      console.error('Error deleting comment:', error);
      toast({
        title: "Error",
        description: "Failed to delete comment. Please try again.",
        variant: "destructive",
      });
    } else {
      fetchComments();
      onCommentUpdate();
      toast({
        title: "Comment deleted!",
        description: "Your comment has been removed.",
      });
    }
  };

  const handleDeleteReply = async (replyId: string) => {
    const { error } = await supabase
      .from('comment_replies')
      .update({ is_deleted: true })
      .eq('id', replyId);

    if (error) {
      console.error('Error deleting reply:', error);
      toast({
        title: "Error",
        description: "Failed to delete reply. Please try again.",
        variant: "destructive",
      });
    } else {
      fetchReplies();
      onCommentUpdate();
      toast({
        title: "Reply deleted!",
        description: "Your reply has been removed.",
      });
    }
  };

  const getRepliesForComment = (commentId: string) => 
    replies.filter(reply => reply.parent_comment_id === commentId && !reply.is_deleted);

  const startEdit = (type: 'comment' | 'reply', id: string, content: string) => {
    if (type === 'comment') {
      setEditingComment(id);
    } else {
      setEditingReply(id);
    }
    setEditContent(content);
  };

  const cancelEdit = () => {
    setEditingComment(null);
    setEditingReply(null);
    setEditContent('');
  };

  return (
    <div className="border-t border-border pt-4">
      {user ? (
        <div className="space-y-4">
          {comments.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Comments ({comments.filter(c => !c.is_deleted).length})</h4>
              {comments.filter(c => !c.is_deleted).map((comment) => (
                <div key={comment.id} className="space-y-2">
                  <div className="bg-muted/20 rounded-lg p-3">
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
                        {user.id === comment.user_id && (
                          <div className="flex space-x-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => startEdit('comment', comment.id, comment.content)}
                              className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                            >
                              <Edit2 className="w-3 h-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteComment(comment.id)}
                              className="h-6 w-6 p-0 text-muted-foreground hover:text-red-500"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {editingComment === comment.id ? (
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
                            onClick={() => handleEditComment(comment.id)}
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
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                              className="text-xs text-muted-foreground hover:text-foreground p-0 h-auto"
                            >
                              <Reply className="w-3 h-3 mr-1" />
                              Reply
                            </Button>
                            <CommentReactions commentId={comment.id} />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  
                  {/* Replies */}
                  {getRepliesForComment(comment.id).map((reply) => (
                    <div key={reply.id} className="ml-6 bg-muted/10 rounded-lg p-3">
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
                          {user.id === reply.user_id && (
                            <div className="flex space-x-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => startEdit('reply', reply.id, reply.content)}
                                className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                              >
                                <Edit2 className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteReply(reply.id)}
                                className="h-6 w-6 p-0 text-muted-foreground hover:text-red-500"
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {editingReply === reply.id ? (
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
                              onClick={() => handleEditReply(reply.id)}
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
                  ))}
                  
                  {/* Reply form */}
                  {replyingTo === comment.id && (
                    <div className="ml-6 space-y-2">
                      <Input 
                        placeholder="Write your reply... (use @username to mention someone)"
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        className="w-full"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleReplySubmit(comment.id);
                          }
                        }}
                      />
                      <div className="flex justify-end space-x-2">
                        <Button 
                          variant="outline"
                          size="sm" 
                          onClick={() => setReplyingTo(null)}
                        >
                          Cancel
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={() => handleReplySubmit(comment.id)}
                          disabled={!replyContent.trim() || isSubmitting}
                          className="flex items-center space-x-1"
                        >
                          <Send className="w-4 h-4" />
                          <span>{isSubmitting ? 'Posting...' : 'Reply'}</span>
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          
          <div className="w-full space-y-2">
            <Input 
              placeholder="Share your thoughts about this event... (use @username to mention someone)" 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full"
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
          
          <div className="text-sm text-muted-foreground">
            {randomTagline}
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
