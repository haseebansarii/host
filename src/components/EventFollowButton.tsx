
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

  // Check if this is a special event (non-UUID)
  const isSpecialEvent = !eventId.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);

  useEffect(() => {
    if (user && !isSpecialEvent) {
      checkFollowStatus();
    }
  }, [user, eventId, isSpecialEvent]);

  const checkFollowStatus = async () => {
    if (!user || isSpecialEvent) return;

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

    if (isSpecialEvent) {
      // For special events, add to favorites instead
      const { data: existingFavorite } = await supabase
        .from('favorites')
        .select('id')
        .eq('user_id', user.id)
        .eq('event_id', eventId)
        .single();

      if (existingFavorite) {
        // Remove from favorites
        const { error } = await supabase
          .from('favorites')
          .delete()
          .eq('user_id', user.id)
          .eq('event_id', eventId);

        if (error) {
          console.error('Error removing from favorites:', error);
          toast({
            title: "Error",
            description: "Failed to remove from favorites. Please try again.",
            variant: "destructive",
          });
        } else {
          setIsFollowing(false);
          toast({
            title: "Removed from favorites",
            description: "Event removed from your favorites.",
          });
        }
      } else {
        // Add to favorites
        const { error } = await supabase
          .from('favorites')
          .insert({
            user_id: user.id,
            event_id: eventId,
          });

        if (error) {
          console.error('Error adding to favorites:', error);
          toast({
            title: "Error",
            description: "Failed to add to favorites. Please try again.",
            variant: "destructive",
          });
        } else {
          setIsFollowing(true);
          toast({
            title: "Added to favorites!",
            description: "Event added to your favorites.",
          });
        }
      }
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
