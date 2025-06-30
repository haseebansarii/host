
import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface CommentReactionsProps {
  commentId?: string;
  replyId?: string;
  onReactionUpdate?: () => void;
}

const CommentReactions = ({ commentId, replyId, onReactionUpdate }: CommentReactionsProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [reactions, setReactions] = useState<{ like: number }>({ like: 0 });
  const [userReacted, setUserReacted] = useState(false);

  useEffect(() => {
    if (user) {
      fetchReactions();
      fetchUserReaction();
    }
  }, [commentId, replyId, user]);

  const fetchReactions = async () => {
    const query = supabase
      .from('comment_reactions')
      .select('reaction_type');

    if (commentId) {
      query.eq('comment_id', commentId);
    } else if (replyId) {
      query.eq('reply_id', replyId);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching comment reactions:', error);
      return;
    }

    const counts = { like: 0 };
    data?.forEach((reaction) => {
      if (reaction.reaction_type === 'like') {
        counts.like++;
      }
    });

    setReactions(counts);
  };

  const fetchUserReaction = async () => {
    if (!user) return;

    const query = supabase
      .from('comment_reactions')
      .select('*')
      .eq('user_id', user.id)
      .eq('reaction_type', 'like');

    if (commentId) {
      query.eq('comment_id', commentId);
    } else if (replyId) {
      query.eq('reply_id', replyId);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching user reaction:', error);
      return;
    }

    setUserReacted(data && data.length > 0);
  };

  const handleReaction = async () => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to react to comments.",
        variant: "destructive",
      });
      return;
    }

    if (userReacted) {
      // Remove reaction
      const query = supabase
        .from('comment_reactions')
        .delete()
        .eq('user_id', user.id)
        .eq('reaction_type', 'like');

      if (commentId) {
        query.eq('comment_id', commentId);
      } else if (replyId) {
        query.eq('reply_id', replyId);
      }

      const { error } = await query;

      if (error) {
        console.error('Error removing reaction:', error);
        return;
      }
    } else {
      // Add reaction
      const insertData: any = {
        user_id: user.id,
        reaction_type: 'like',
      };

      if (commentId) {
        insertData.comment_id = commentId;
      } else if (replyId) {
        insertData.reply_id = replyId;
      }

      const { error } = await supabase
        .from('comment_reactions')
        .insert(insertData);

      if (error) {
        console.error('Error adding reaction:', error);
        return;
      }
    }

    fetchReactions();
    fetchUserReaction();
    onReactionUpdate?.();
  };

  if (!user) return null;

  return (
    <button
      onClick={handleReaction}
      className={`flex items-center space-x-1 text-xs px-2 py-1 rounded hover:bg-muted/20 transition-colors ${
        userReacted ? 'text-red-500' : 'text-muted-foreground hover:text-foreground'
      }`}
    >
      <Heart className={`w-3 h-3 ${userReacted ? 'fill-current' : ''}`} />
      <span>{reactions.like || ''}</span>
    </button>
  );
};

export default CommentReactions;
