
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface EventFollowButtonProps {
  eventId: string;
}

const EventFollowButton = ({ eventId }: EventFollowButtonProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isFollowing, setIsFollowing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      checkFollowStatus();
    }
  }, [user, eventId]);

  const checkFollowStatus = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('event_follows')
      .select('id')
      .eq('user_id', user.id)
      .eq('event_id', eventId)
      .single();

    if (!error && data) {
      setIsFollowing(true);
    }
  };

  const handleToggleFollow = async () => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to follow events.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    if (isFollowing) {
      // Unfollow
      const { error } = await supabase
        .from('event_follows')
        .delete()
        .eq('user_id', user.id)
        .eq('event_id', eventId);

      if (error) {
        console.error('Error unfollowing event:', error);
        toast({
          title: "Error",
          description: "Failed to unfollow event. Please try again.",
          variant: "destructive",
        });
      } else {
        setIsFollowing(false);
        toast({
          title: "Event unfollowed",
          description: "You will no longer receive notifications for this event.",
        });
      }
    } else {
      // Follow
      const { error } = await supabase
        .from('event_follows')
        .insert({
          user_id: user.id,
          event_id: eventId,
        });

      if (error) {
        console.error('Error following event:', error);
        toast({
          title: "Error",
          description: "Failed to follow event. Please try again.",
          variant: "destructive",
        });
      } else {
        setIsFollowing(true);
        toast({
          title: "Event followed!",
          description: "You'll receive notifications about this event.",
        });
      }
    }

    setIsLoading(false);
  };

  if (!user) return null;

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleToggleFollow}
      disabled={isLoading}
      className={`flex items-center space-x-1 ${
        isFollowing ? 'text-red-500 hover:text-red-600' : 'text-muted-foreground hover:text-[#403514]'
      }`}
    >
      <Heart className={`w-4 h-4 ${isFollowing ? 'fill-current' : ''}`} />
      <span className="text-xs">{isFollowing ? 'Following' : 'Follow'}</span>
    </Button>
  );
};

export default EventFollowButton;
