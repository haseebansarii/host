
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

    try {
      console.log('Checking follow status for event:', eventId, 'by user:', user.id);
      
      // Check both event_follows and favorites tables
      const [{ data: followData }, { data: favoriteData }] = await Promise.all([
        supabase
          .from('event_follows')
          .select('id')
          .eq('user_id', user.id)
          .eq('event_id', eventId)
          .single(),
        supabase
          .from('favorites')
          .select('id')
          .eq('user_id', user.id)
          .eq('event_id', eventId)
          .single()
      ]);

      const isCurrentlyFollowing = !!(followData || favoriteData);
      console.log('Follow status:', isCurrentlyFollowing);
      setIsFollowing(isCurrentlyFollowing);
    } catch (error) {
      console.error('Error checking follow status:', error);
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

    try {
      if (isFollowing) {
        console.log('Unfollowing event:', eventId, 'by user:', user.id);
        
        // Remove from both tables
        await Promise.all([
          supabase
            .from('event_follows')
            .delete()
            .eq('user_id', user.id)
            .eq('event_id', eventId),
          supabase
            .from('favorites')
            .delete()
            .eq('user_id', user.id)
            .eq('event_id', eventId)
        ]);

        setIsFollowing(false);
        toast({
          title: "Event unfollowed",
          description: "You will no longer receive notifications for this event.",
        });
      } else {
        console.log('Following event:', eventId, 'by user:', user.id);
        
        // Add to both tables
        await Promise.all([
          supabase
            .from('event_follows')
            .insert({
              user_id: user.id,
              event_id: eventId,
            }),
          supabase
            .from('favorites')
            .insert({
              user_id: user.id,
              event_id: eventId,
            })
        ]);

        setIsFollowing(true);
        toast({
          title: "Event followed!",
          description: "You'll receive notifications and this event has been added to your favourites.",
        });
      }
    } catch (error) {
      console.error('Error toggling follow status:', error);
      toast({
        title: "Error",
        description: "Failed to update follow status. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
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
      <span className="text-xs">{isFollowing ? 'Favourited' : 'Favourites'}</span>
    </Button>
  );
};

export default EventFollowButton;
