import { useState, useEffect } from "react";
import { Heart, ThumbsUp, ThumbsDown, Ghost } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ReactionCounts {
  like: number;
  love: number;
  thumbs_up: number;
  thumbs_down: number;
  ghost: number;
}

interface CommentReactionsProps {
  commentId?: string;
  replyId?: string;
  onReactionUpdate?: () => void;
}

const EnhancedCommentReactions = ({ commentId, replyId, onReactionUpdate }: CommentReactionsProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [reactions, setReactions] = useState<ReactionCounts>({ 
    like: 0, 
    love: 0, 
    thumbs_up: 0, 
    thumbs_down: 0, 
    ghost: 0 
  });
  const [userReactions, setUserReactions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (user) {
      fetchReactions();
      fetchUserReactions();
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

    const counts: ReactionCounts = { 
      like: 0, 
      love: 0, 
      thumbs_up: 0, 
      thumbs_down: 0, 
      ghost: 0 
    };
    
    data?.forEach((reaction) => {
      const type = reaction.reaction_type as keyof ReactionCounts;
      if (counts.hasOwnProperty(type)) {
        counts[type]++;
      }
    });

    setReactions(counts);
  };

  const fetchUserReactions = async () => {
    if (!user) return;

    const query = supabase
      .from('comment_reactions')
      .select('reaction_type')
      .eq('user_id', user.id);

    if (commentId) {
      query.eq('comment_id', commentId);
    } else if (replyId) {
      query.eq('reply_id', replyId);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching user reactions:', error);
      return;
    }

    const userReactionMap: Record<string, boolean> = {};
    data?.forEach((reaction) => {
      userReactionMap[reaction.reaction_type] = true;
    });

    setUserReactions(userReactionMap);
  };

  const handleReaction = async (reactionType: string) => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to react to comments.",
        variant: "destructive",
      });
      return;
    }

    const isCurrentlyReacted = userReactions[reactionType];

    try {
      if (isCurrentlyReacted) {
        // Remove reaction
        const query = supabase
          .from('comment_reactions')
          .delete()
          .eq('user_id', user.id)
          .eq('reaction_type', reactionType);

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
          reaction_type: reactionType,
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
      fetchUserReactions();
      onReactionUpdate?.();
    } catch (error) {
      console.error('Error handling reaction:', error);
      toast({
        title: "Error",
        description: "Failed to update reaction. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (!user) return null;

  const reactionButtons = [
    { type: 'thumbs_up', icon: ThumbsUp, label: 'Like', color: 'text-blue-500' },
    { type: 'thumbs_down', icon: ThumbsDown, label: 'Dislike', color: 'text-red-500' },
    { type: 'love', icon: Heart, label: 'Love', color: 'text-red-500' },
    { type: 'ghost', icon: Ghost, label: 'Spooky', color: 'text-purple-400' },
  ];

  return (
    <div className="flex items-center space-x-1 mt-2">
      {reactionButtons.map(({ type, icon: Icon, label, color }) => {
        const count = reactions[type as keyof ReactionCounts];
        const isReacted = userReactions[type];
        
        if (count === 0 && !isReacted) return null;
        
        return (
          <button
            key={type}
            onClick={() => handleReaction(type)}
            className={`flex items-center space-x-1 text-xs px-2 py-1 rounded-full hover:bg-muted/20 transition-colors ${
              isReacted ? `${color} font-medium` : 'text-muted-foreground hover:text-foreground'
            }`}
            title={label}
          >
            <Icon className={`w-3 h-3 ${isReacted ? 'fill-current' : ''}`} />
            {count > 0 && <span>{count}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default EnhancedCommentReactions;