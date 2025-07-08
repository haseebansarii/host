
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  start_date?: string;
  end_date?: string;
}

interface ReactionCounts {
  [eventId: string]: {
    heart: number;
    ghost: number;
    flame: number;
    interested: number;
    going: number;
  };
}

interface UserReactions {
  [eventId: string]: {
    heart: boolean;
    ghost: boolean;
    flame: boolean;
    interested: boolean;
    going: boolean;
  };
}

interface CommentCounts {
  [eventId: string]: number;
}

export const useEventData = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [reactionCounts, setReactionCounts] = useState<ReactionCounts>({});
  const [userReactions, setUserReactions] = useState<UserReactions>({});
  const [commentCounts, setCommentCounts] = useState<CommentCounts>({});

  const fetchEvents = async () => {
    console.log('Fetching events...');
    
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching events:', error);
    } else {
      console.log('Events fetched:', data?.length);
      setEvents(data || []);
    }
  };

  const fetchReactionCounts = async () => {
    console.log('Fetching reaction counts...');
    
    const { data, error } = await supabase
      .from('reactions')
      .select('event_id, reaction_type');

    if (error) {
      console.error('Error fetching reactions:', error);
      return;
    }

    console.log('Reactions fetched:', data?.length);

    const counts: ReactionCounts = {};
    data?.forEach((reaction) => {
      if (!counts[reaction.event_id]) {
        counts[reaction.event_id] = { heart: 0, ghost: 0, flame: 0, interested: 0, going: 0 };
      }
      const reactionType = reaction.reaction_type as keyof ReactionCounts[string];
      counts[reaction.event_id][reactionType]++;
    });

    setReactionCounts(counts);
  };

  const fetchUserReactions = async () => {
    if (!user) return;

    console.log('Fetching user reactions for user:', user.id);

    const { data, error } = await supabase
      .from('reactions')
      .select('event_id, reaction_type')
      .eq('user_id', user.id);

    if (error) {
      console.error('Error fetching user reactions:', error);
      return;
    }

    console.log('User reactions fetched:', data?.length);

    const userReactionMap: UserReactions = {};
    data?.forEach((reaction) => {
      if (!userReactionMap[reaction.event_id]) {
        userReactionMap[reaction.event_id] = { heart: false, ghost: false, flame: false, interested: false, going: false };
      }
      const reactionType = reaction.reaction_type as keyof UserReactions[string];
      userReactionMap[reaction.event_id][reactionType] = true;
    });

    setUserReactions(userReactionMap);
  };

  const fetchCommentCounts = async () => {
    console.log('Fetching comment counts...');
    
    const { data, error } = await supabase
      .from('comments')
      .select('event_id')
      .eq('is_deleted', false);

    if (error) {
      console.error('Error fetching comments:', error);
      return;
    }

    console.log('Comments fetched:', data?.length);

    const counts: CommentCounts = {};
    data?.forEach((comment) => {
      counts[comment.event_id] = (counts[comment.event_id] || 0) + 1;
    });

    setCommentCounts(counts);
  };

  const refreshData = () => {
    console.log('Refreshing all event data...');
    fetchReactionCounts();
    fetchUserReactions();
    fetchCommentCounts();
  };

  useEffect(() => {
    fetchEvents();
    fetchReactionCounts();
    fetchCommentCounts();
    if (user) {
      fetchUserReactions();
    }
  }, [user]);

  return {
    events,
    reactionCounts,
    userReactions,
    commentCounts,
    refreshData,
  };
};
