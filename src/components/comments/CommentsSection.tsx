
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import CommentsList from "./CommentsList";
import CommentForm from "./CommentForm";
import ActivitySummary from "./ActivitySummary";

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

interface CommentsSectionProps {
  eventId: string;
  onCommentUpdate: () => void;
  reactionCount: number;
}

const CommentsSection = ({ eventId, onCommentUpdate, reactionCount }: CommentsSectionProps) => {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [replies, setReplies] = useState<CommentReply[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user) {
      fetchComments();
      fetchReplies();
      checkAdminStatus();
    }
  }, [eventId, user]);

  const checkAdminStatus = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from('profiles')
      .select('is_admin')
      .eq('id', user.id)
      .single();

    if (!error && data) {
      setIsAdmin(data.is_admin || false);
    }
  };

  const fetchComments = async () => {
  const { data, error } = await supabase
    .from('comments')
    .select('id, content, created_at, updated_at, user_id, is_deleted, is_pinned, is_flagged, attachment_url, attachment_name')
    .eq('event_id', eventId)
    .order('is_pinned', { ascending: false })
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
      .select('id, content, created_at, updated_at, user_id, parent_comment_id, is_deleted, is_flagged')
      .eq('event_id', eventId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching replies:', error);
    } else {
      setReplies(data || []);
    }
  };

  const handleCommentAdded = () => {
    fetchComments();
    onCommentUpdate();
  };

  const handleReplyAdded = () => {
    fetchReplies();
    onCommentUpdate();
  };

  const handleCommentEdit = () => {
    fetchComments();
  };

  const handleCommentDelete = () => {
    fetchComments();
    onCommentUpdate();
  };

  const handleReplyEdit = () => {
    fetchReplies();
  };

  const handleReplyDelete = () => {
    fetchReplies();
    onCommentUpdate();
  };

  const visibleComments = comments.filter(c => !c.is_deleted);
  const totalComments = visibleComments.length;

  return (
    <div className="space-y-4">
      <ActivitySummary 
        reactionCount={reactionCount} 
        commentCount={totalComments} 
      />
      
      <CommentsList
        comments={comments}
        replies={replies}
        eventId={eventId}
        isAdmin={isAdmin}
        onCommentEdit={handleCommentEdit}
        onCommentDelete={handleCommentDelete}
        onReplyEdit={handleReplyEdit}
        onReplyDelete={handleReplyDelete}
        onReplyAdded={handleReplyAdded}
      />
      
      <CommentForm
        eventId={eventId}
        onCommentAdded={handleCommentAdded}
      />
    </div>
  );
};

export default CommentsSection;
