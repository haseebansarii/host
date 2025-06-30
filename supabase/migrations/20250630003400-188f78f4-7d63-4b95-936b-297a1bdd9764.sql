
-- Add admin features and attachments support to comments
ALTER TABLE public.comments ADD COLUMN IF NOT EXISTS is_pinned BOOLEAN DEFAULT false;
ALTER TABLE public.comments ADD COLUMN IF NOT EXISTS is_flagged BOOLEAN DEFAULT false;
ALTER TABLE public.comments ADD COLUMN IF NOT EXISTS attachment_url TEXT;
ALTER TABLE public.comments ADD COLUMN IF NOT EXISTS attachment_name TEXT;

-- Add same features to replies
ALTER TABLE public.comment_replies ADD COLUMN IF NOT EXISTS is_flagged BOOLEAN DEFAULT false;
ALTER TABLE public.comment_replies ADD COLUMN IF NOT EXISTS attachment_url TEXT;
ALTER TABLE public.comment_replies ADD COLUMN IF NOT EXISTS attachment_name TEXT;

-- Create event_follows table for follow functionality
CREATE TABLE IF NOT EXISTS public.event_follows (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, event_id)
);

-- Enable RLS on event_follows
ALTER TABLE public.event_follows ENABLE ROW LEVEL SECURITY;

-- Create policies for event_follows
CREATE POLICY "Users can view all event follows" 
  ON public.event_follows 
  FOR SELECT 
  USING (true);

CREATE POLICY "Users can create their own event follows" 
  ON public.event_follows 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own event follows" 
  ON public.event_follows 
  FOR DELETE 
  USING (auth.uid() = user_id);

-- Update events with proper duration and formatted dates
UPDATE public.events SET 
  end_date = start_date + INTERVAL '12 days'
WHERE location ILIKE '%california%' OR location ILIKE '%nevada%';

UPDATE public.events SET 
  end_date = start_date + INTERVAL '4 days'
WHERE location ILIKE '%hobart%' OR location ILIKE '%port arthur%' OR location ILIKE '%tasmania%';

-- Add sample events if they don't exist
INSERT INTO public.events (title, description, location, start_date, end_date) 
SELECT 
  'USA Paranormal Road Trip',
  'From Alcatraz to the Clown Motel, uncover secrets buried in America''s haunted heartland. Walk through Goldfield Hotel, sleep aboard the USS Hornet, stand where legends refuse to die.',
  'California, Nevada',
  '2026-11-04',
  '2026-11-16'
WHERE NOT EXISTS (SELECT 1 FROM public.events WHERE title = 'USA Paranormal Road Trip');

INSERT INTO public.events (title, description, location, start_date, end_date)
SELECT
  'Tasmania Paranormal Getaway',
  'Australia''s most haunted state, where echoes of the past never sleep. History clings to every stone, Tasmania hides what others fear.',
  'Hobart, Port Arthur',
  '2026-04-17',
  '2026-04-21'
WHERE NOT EXISTS (SELECT 1 FROM public.events WHERE title = 'Tasmania Paranormal Getaway');
