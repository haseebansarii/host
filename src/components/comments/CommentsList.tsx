
import { useState } from "react";
import CommentItem from "./CommentItem";
import CommentReplyItem from "./CommentReplyItem";
import ReplyForm from "./ReplyForm";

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

interface CommentsListProps {
  comments: Comment[];
  replies: CommentReply[];
  eventId: string;
  isAdmin: boolean;
  onCommentEdit: () => void;
  onCommentDelete: () => void;
  onReplyEdit: () => void;
  onReplyDelete: () => void;
  onReplyAdded: () => void;
}

const CommentsList = ({
  comments,
  replies,
  eventId,
  isAdmin,
  onCommentEdit,
  onCommentDelete,
  onReplyEdit,
  onReplyDelete,
  onReplyAdded
}: CommentsListProps) => {
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const getRepliesForComment = (commentId: string) => 
    replies.filter(reply => reply.parent_comment_id === commentId && !reply.is_deleted);

  const visibleComments = comments.filter(c => !c.is_deleted);

  if (visibleComments.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <h4 className="font-semibold text-foreground">Comments ({visibleComments.length})</h4>
      {visibleComments.map((comment) => (
        <div key={comment.id} className="space-y-2">
          <CommentItem
            comment={comment}
            onEdit={onCommentEdit}
            onDelete={onCommentDelete}
            onReply={setReplyingTo}
            isReplying={replyingTo === comment.id}
            isAdmin={isAdmin}
          />
          
          {/* Replies */}
          {getRepliesForComment(comment.id).map((reply) => (
            <CommentReplyItem
              key={reply.id}
              reply={reply}
              onEdit={onReplyEdit}
              onDelete={onReplyDelete}
              isAdmin={isAdmin}
            />
          ))}
          
          {/* Reply form */}
          {replyingTo === comment.id && (
            <ReplyForm
              parentComment={comment}
              eventId={eventId}
              onReplyAdded={() => {
                onReplyAdded();
                setReplyingTo(null);
              }}
              onCancel={() => setReplyingTo(null)}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default CommentsList;
