
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export const useFavorites = () => {
  const { user } = useAuth();
  const [favoriteEventIds, setFavoriteEventIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchFavorites = async () => {
    if (!user) {
      setFavoriteEventIds([]);
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('favorites')
        .select('event_id')
        .eq('user_id', user.id);

      if (error) {
        console.error('Error fetching favorites:', error);
        return;
      }

      setFavoriteEventIds(data?.map(fav => fav.event_id) || []);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, [user]);

  const toggleFavorite = async (eventId: string) => {
    if (!user) return false;

    const isFavorited = favoriteEventIds.includes(eventId);
    
    try {
      if (isFavorited) {
        const { error } = await supabase
          .from('favorites')
          .delete()
          .eq('user_id', user.id)
          .eq('event_id', eventId);

        if (error) throw error;
        setFavoriteEventIds(prev => prev.filter(id => id !== eventId));
      } else {
        const { error } = await supabase
          .from('favorites')
          .insert({
            user_id: user.id,
            event_id: eventId,
          });

        if (error) throw error;
        setFavoriteEventIds(prev => [...prev, eventId]);
      }
      
      return true;
    } catch (error) {
      console.error('Error toggling favorite:', error);
      return false;
    }
  };

  return {
    favoriteEventIds,
    isLoading,
    refreshFavorites: fetchFavorites,
    toggleFavorite,
    isFavorited: (eventId: string) => favoriteEventIds.includes(eventId),
  };
};
