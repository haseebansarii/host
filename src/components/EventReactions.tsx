
import { Heart, Ghost, Flame, Zap, Eye, Star } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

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

interface EventReactionsProps {
  eventId: string;
  reactionCounts: ReactionCounts;
  userReactions: UserReactions;
  onReactionUpdate: () => void;
}

const EventReactions = ({ eventId, reactionCounts, userReactions, onReactionUpdate }: EventReactionsProps) => {
  const { user } = useAuth();
  const { toast } = useToast();

  const handleReaction = async (reactionType: string) => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to react to events.",
        variant: "destructive",
      });
      return;
    }

    const isCurrentlySelected = userReactions[eventId]?.[reactionType as keyof typeof userReactions[typeof eventId]];

    try {
      if (isCurrentlySelected) {
        console.log('Removing reaction:', reactionType, 'for event:', eventId, 'by user:', user.id);
        
        // Remove reaction
        const { error } = await supabase
          .from('reactions')
          .delete()
          .eq('user_id', user.id)
          .eq('event_id', eventId)
          .eq('reaction_type', reactionType);

        if (error) {
          console.error('Error removing reaction:', error);
          throw error;
        }
      } else {
        console.log('Adding reaction:', reactionType, 'for event:', eventId, 'by user:', user.id);
        
        // Add reaction
        const { error } = await supabase
          .from('reactions')
          .insert({
            user_id: user.id,
            event_id: eventId,
            reaction_type: reactionType,
          });

        if (error) {
          console.error('Error adding reaction:', error);
          throw error;
        }
      }

      console.log('Reaction updated successfully');
      onReactionUpdate();
    } catch (error) {
      console.error('Error handling reaction:', error);
      toast({
        title: "Error updating reaction",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const getReactionCount = (reactionType: string) => {
    return reactionCounts[eventId]?.[reactionType as keyof typeof reactionCounts[typeof eventId]] || 0;
  };

  const isReactionSelected = (reactionType: string) => {
    return userReactions[eventId]?.[reactionType as keyof typeof userReactions[typeof eventId]] || false;
  };

  const reactions = [
    { type: 'heart', icon: Heart, color: 'text-red-500', hoverColor: 'group-hover:text-red-400', tooltip: 'Love this!' },
    { 
      type: 'ghost', 
      icon: Ghost, 
      color: 'text-purple-400', 
      hoverColor: 'group-hover:text-purple-300', 
      tooltip: 'Haunted',
      customStyle: (selected: boolean) => selected ? 'text-purple-400 fill-purple-400' : 'text-purple-400'
    },
    { type: 'flame', icon: Flame, color: 'text-orange-500', hoverColor: 'group-hover:text-orange-400', tooltip: 'Hot event!' },
    { type: 'interested', icon: Star, color: 'text-yellow-400', hoverColor: 'group-hover:text-yellow-300', tooltip: 'Interested' },
    { type: 'going', icon: Zap, color: 'text-green-500', hoverColor: 'group-hover:text-green-400', tooltip: 'Can\'t wait!' },
  ];

  // Only show reactions to logged-in users
  if (!user) {
    return null;
  }

  return (
    <div className="border-t border-border pt-4">
      <TooltipProvider>
        <div className="flex items-center justify-center space-x-6">
          {reactions.map(({ type, icon: Icon, color, hoverColor, tooltip, customStyle }) => (
            <Tooltip key={type}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => handleReaction(type)}
                  disabled={!user}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-200 hover:scale-110 group ${
                    !user ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <Icon 
                    className={`w-5 h-5 ${
                      customStyle 
                        ? customStyle(isReactionSelected(type))
                        : `${color} ${hoverColor} ${isReactionSelected(type) ? 'fill-current' : ''}`
                    }`} 
                  />
                  <span className="text-sm font-medium">{getReactionCount(type)}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{tooltip}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </div>
  );
};

export default EventReactions;
