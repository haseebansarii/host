-- Create push notification subscriptions table
CREATE TABLE public.push_subscriptions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  endpoint TEXT NOT NULL,
  p256dh_key TEXT NOT NULL,
  auth_key TEXT NOT NULL,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, endpoint)
);

-- Create notification preferences table
CREATE TABLE public.notification_preferences (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
  push_enabled BOOLEAN NOT NULL DEFAULT false,
  event_updates BOOLEAN NOT NULL DEFAULT true,
  promotions BOOLEAN NOT NULL DEFAULT false,
  comments BOOLEAN NOT NULL DEFAULT true,
  event_reminders BOOLEAN NOT NULL DEFAULT true,
  community_alerts BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create push notifications table for admin management
CREATE TABLE public.push_notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  sent_by UUID NOT NULL REFERENCES profiles(id),
  recipient_type TEXT NOT NULL CHECK (recipient_type IN ('all', 'event', 'specific')),
  recipient_ids UUID[],
  event_id UUID REFERENCES events(id),
  sent_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  total_sent INTEGER NOT NULL DEFAULT 0,
  success_count INTEGER NOT NULL DEFAULT 0,
  failure_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.push_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.push_notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for push_subscriptions
CREATE POLICY "Users can manage their own push subscriptions"
ON public.push_subscriptions 
FOR ALL 
USING (auth.uid() = user_id);

-- RLS Policies for notification_preferences  
CREATE POLICY "Users can manage their own notification preferences"
ON public.notification_preferences 
FOR ALL 
USING (auth.uid() = user_id);

-- RLS Policies for push_notifications
CREATE POLICY "Admins can manage push notifications"
ON public.push_notifications 
FOR ALL 
USING (EXISTS (
  SELECT 1 FROM profiles 
  WHERE profiles.id = auth.uid() 
  AND profiles.is_admin = true
));

CREATE POLICY "Users can view notifications sent to them"
ON public.push_notifications 
FOR SELECT 
USING (
  recipient_type = 'all' OR 
  auth.uid() = ANY(recipient_ids)
);

-- Create triggers for updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_push_subscriptions_updated_at
  BEFORE UPDATE ON public.push_subscriptions
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_notification_preferences_updated_at
  BEFORE UPDATE ON public.notification_preferences
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Function to get users for push notifications
CREATE OR REPLACE FUNCTION public.get_push_notification_recipients(
  p_recipient_type TEXT,
  p_event_id UUID DEFAULT NULL,
  p_recipient_ids UUID[] DEFAULT NULL
)
RETURNS TABLE (
  user_id UUID,
  endpoint TEXT,
  p256dh_key TEXT,
  auth_key TEXT
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF p_recipient_type = 'all' THEN
    RETURN QUERY
    SELECT ps.user_id, ps.endpoint, ps.p256dh_key, ps.auth_key
    FROM push_subscriptions ps
    JOIN notification_preferences np ON ps.user_id = np.user_id
    WHERE np.push_enabled = true;
    
  ELSIF p_recipient_type = 'event' AND p_event_id IS NOT NULL THEN
    RETURN QUERY
    SELECT ps.user_id, ps.endpoint, ps.p256dh_key, ps.auth_key
    FROM push_subscriptions ps
    JOIN notification_preferences np ON ps.user_id = np.user_id
    JOIN event_registrations er ON ps.user_id = er.user_id
    WHERE np.push_enabled = true 
    AND np.event_updates = true
    AND er.event_id = p_event_id;
    
  ELSIF p_recipient_type = 'specific' AND p_recipient_ids IS NOT NULL THEN
    RETURN QUERY
    SELECT ps.user_id, ps.endpoint, ps.p256dh_key, ps.auth_key
    FROM push_subscriptions ps
    JOIN notification_preferences np ON ps.user_id = np.user_id
    WHERE np.push_enabled = true 
    AND ps.user_id = ANY(p_recipient_ids);
  END IF;
END;
$$;