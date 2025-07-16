import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ReactionUsersTooltipProps {
  eventId: string;
  reactionType: string;
  count: number;
  children: React.ReactNode;
}

const ReactionUsersTooltip = ({ eventId, reactionType, count, children }: ReactionUsersTooltipProps) => {
  const [users, setUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchReactionUsers = async () => {
    if (count === 0) return;
    
    setLoading(true);
    try {
      // First get the user IDs from reactions
      const { data: reactionData, error: reactionError } = await supabase
        .from('reactions')
        .select('user_id')
        .eq('event_id', eventId)
        .eq('reaction_type', reactionType);

      if (reactionError) throw reactionError;

      if (reactionData && reactionData.length > 0) {
        const userIds = reactionData.map(r => r.user_id);
        
        // Then get the profile names for those users
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('full_name')
          .in('id', userIds)
          .limit(10);

        if (profileError) throw profileError;

        const userNames = profileData
          .map(profile => profile.full_name)
          .filter(Boolean);

        setUsers(userNames);
      }
    } catch (error) {
      console.error('Error fetching reaction users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMouseEnter = () => {
    if (count > 0 && users.length === 0) {
      fetchReactionUsers();
    }
  };

  const getReactionLabel = () => {
    switch (reactionType) {
      case 'heart': return 'Love this!';
      case 'ghost': return 'Haunted';
      case 'flame': return 'Awesome';
      case 'interested': return 'Interested';
      case 'going': return 'Can\'t wait!';
      default: return 'Reaction';
    }
  };

  const getTooltipContent = () => {
    if (count === 0) return `${getReactionLabel()}: No reactions yet`;
    if (loading) return "Loading...";
    if (users.length === 0) return `${getReactionLabel()}: ${count} reaction${count !== 1 ? 's' : ''}`;

    const displayUsers = users.slice(0, 3);
    const remainingCount = count - displayUsers.length;

    let content = `${getReactionLabel()}:\n${displayUsers.join(", ")}`;
    if (remainingCount > 0) {
      content += ` and ${remainingCount} other${remainingCount !== 1 ? 's' : ''}`;
    }

    return content;
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild onMouseEnter={handleMouseEnter}>
          {children}
        </TooltipTrigger>
        <TooltipContent className="max-w-xs">
          <div className="whitespace-pre-line text-sm">
            {getTooltipContent()}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default ReactionUsersTooltip;