import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

export interface NotificationPreferences {
  push_enabled: boolean;
  event_updates: boolean;
  promotions: boolean;
  comments: boolean;
  event_reminders: boolean;
  community_alerts: boolean;
}

export const usePushNotifications = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isSupported, setIsSupported] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscription, setSubscription] = useState<PushSubscription | null>(null);
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    push_enabled: false,
    event_updates: true,
    promotions: false,
    comments: true,
    event_reminders: true,
    community_alerts: true
  });
  const [loading, setLoading] = useState(false);

  // VAPID public key - this should be configured as a secret in production
  const VAPID_PUBLIC_KEY = 'BK8Ih2aQqGF_TA9BnxSvFww5rI8QjKp1QQ-ZOc8lGZLkF3rGgEjl9SjKpQk7vFB8kK9Lp2GH1RsJnTcS4xMqE8Q';

  // Check if push notifications are supported
  useEffect(() => {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      setIsSupported(true);
      initializeServiceWorker();
    } else {
      console.log('Push notifications are not supported');
    }
  }, []);

  // Load user preferences
  useEffect(() => {
    if (user) {
      loadPreferences();
    }
  }, [user]);

  const initializeServiceWorker = async () => {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      console.log('Service Worker registered:', registration);
      
      // Check if user is already subscribed
      const existingSubscription = await registration.pushManager.getSubscription();
      if (existingSubscription) {
        setSubscription(existingSubscription);
        setIsSubscribed(true);
      }
    } catch (error) {
      console.error('Service Worker registration failed:', error);
    }
  };

  const loadPreferences = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('notification_preferences')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading preferences:', error);
        return;
      }

      if (data) {
        setPreferences(data);
      } else {
        // Create default preferences
        const { error: insertError } = await supabase
          .from('notification_preferences')
          .insert([{
            user_id: user.id,
            ...preferences
          }]);

        if (insertError) {
          console.error('Error creating default preferences:', insertError);
        }
      }
    } catch (error) {
      console.error('Error in loadPreferences:', error);
    }
  };

  const requestPermission = async () => {
    if (!isSupported || !user) return false;

    try {
      const permission = await Notification.requestPermission();
      
      if (permission === 'granted') {
        toast({
          title: "Notifications enabled!",
          description: "You'll now receive push notifications for your selected preferences."
        });
        return true;
      } else {
        toast({
          title: "Notifications blocked",
          description: "Please enable notifications in your browser settings to receive updates.",
          variant: "destructive"
        });
        return false;
      }
    } catch (error) {
      console.error('Error requesting permission:', error);
      toast({
        title: "Error",
        description: "Failed to request notification permission. Please try again.",
        variant: "destructive"
      });
      return false;
    }
  };

  const subscribeToPush = async () => {
    if (!isSupported || !user) return false;

    setLoading(true);
    try {
      const registration = await navigator.serviceWorker.ready;
      
      const pushSubscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
      });

      // Save subscription to database
      const subscriptionData = {
        user_id: user.id,
        endpoint: pushSubscription.endpoint,
        p256dh_key: btoa(String.fromCharCode(...new Uint8Array(pushSubscription.getKey('p256dh')!))),
        auth_key: btoa(String.fromCharCode(...new Uint8Array(pushSubscription.getKey('auth')!))),
        user_agent: navigator.userAgent
      };

      const { error } = await supabase
        .from('push_subscriptions')
        .upsert([subscriptionData], { onConflict: 'user_id,endpoint' });

      if (error) {
        console.error('Error saving subscription:', error);
        toast({
          title: "Error",
          description: "Failed to save push subscription. Please try again.",
          variant: "destructive"
        });
        return false;
      }

      setSubscription(pushSubscription);
      setIsSubscribed(true);
      
      // Update preferences to enable push notifications
      await updatePreferences({ ...preferences, push_enabled: true });

      toast({
        title: "Success!",
        description: "Push notifications have been enabled."
      });
      
      return true;
    } catch (error) {
      console.error('Error subscribing to push:', error);
      toast({
        title: "Error",
        description: "Failed to enable push notifications. Please try again.",
        variant: "destructive"
      });
      return false;
    } finally {
      setLoading(false);
    }
  };

  const unsubscribeFromPush = async () => {
    if (!subscription || !user) return false;

    setLoading(true);
    try {
      await subscription.unsubscribe();
      
      // Remove subscription from database
      const { error } = await supabase
        .from('push_subscriptions')
        .delete()
        .eq('user_id', user.id)
        .eq('endpoint', subscription.endpoint);

      if (error) {
        console.error('Error removing subscription:', error);
      }

      setSubscription(null);
      setIsSubscribed(false);
      
      // Update preferences to disable push notifications
      await updatePreferences({ ...preferences, push_enabled: false });

      toast({
        title: "Unsubscribed",
        description: "Push notifications have been disabled."
      });
      
      return true;
    } catch (error) {
      console.error('Error unsubscribing from push:', error);
      toast({
        title: "Error",
        description: "Failed to disable push notifications. Please try again.",
        variant: "destructive"
      });
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updatePreferences = async (newPreferences: Partial<NotificationPreferences>) => {
    if (!user) return;

    try {
      const updatedPreferences = { ...preferences, ...newPreferences };
      
      const { error } = await supabase
        .from('notification_preferences')
        .upsert([{
          user_id: user.id,
          ...updatedPreferences
        }], { onConflict: 'user_id' });

      if (error) {
        console.error('Error updating preferences:', error);
        toast({
          title: "Error",
          description: "Failed to update notification preferences.",
          variant: "destructive"
        });
        return;
      }

      setPreferences(updatedPreferences);
      
      toast({
        title: "Preferences updated",
        description: "Your notification preferences have been saved."
      });
    } catch (error) {
      console.error('Error in updatePreferences:', error);
    }
  };

  const enablePushNotifications = async () => {
    const hasPermission = await requestPermission();
    if (hasPermission) {
      return await subscribeToPush();
    }
    return false;
  };

  return {
    isSupported,
    isSubscribed,
    preferences,
    loading,
    enablePushNotifications,
    unsubscribeFromPush,
    updatePreferences,
    requestPermission
  };
};

// Utility function to convert VAPID key
function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/');

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}