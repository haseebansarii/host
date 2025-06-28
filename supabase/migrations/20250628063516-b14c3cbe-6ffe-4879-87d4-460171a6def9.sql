
-- Create table for comment replies (nested comments)
CREATE TABLE public.comment_replies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  parent_comment_id UUID NOT NULL REFERENCES public.comments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  event_id UUID NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for user mentions in comments
CREATE TABLE public.comment_mentions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  comment_id UUID REFERENCES public.comments(id) ON DELETE CASCADE,
  reply_id UUID REFERENCES public.comment_replies(id) ON DELETE CASCADE,
  mentioned_user_id UUID NOT NULL,
  mentioned_by_user_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for experience sharing on completed events
CREATE TABLE public.experience_shares (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  event_id UUID NOT NULL,
  content TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for event itineraries
CREATE TABLE public.event_itineraries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  event_id UUID NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  date DATE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for itinerary items
CREATE TABLE public.itinerary_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  itinerary_id UUID NOT NULL REFERENCES public.event_itineraries(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  start_time TIME,
  end_time TIME,
  item_type TEXT DEFAULT 'activity',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add event dates to events table
ALTER TABLE public.events 
ADD COLUMN start_date DATE,
ADD COLUMN end_date DATE;

-- Enable RLS for new tables
ALTER TABLE public.comment_replies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comment_mentions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experience_shares ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_itineraries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itinerary_items ENABLE ROW LEVEL SECURITY;

-- RLS policies for comment replies (everyone can read, users can create their own)
CREATE POLICY "Anyone can view comment replies" ON public.comment_replies FOR SELECT USING (true);
CREATE POLICY "Users can create their own replies" ON public.comment_replies FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own replies" ON public.comment_replies FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own replies" ON public.comment_replies FOR DELETE USING (auth.uid() = user_id);

-- RLS policies for comment mentions
CREATE POLICY "Anyone can view mentions" ON public.comment_mentions FOR SELECT USING (true);
CREATE POLICY "Users can create mentions" ON public.comment_mentions FOR INSERT WITH CHECK (auth.uid() = mentioned_by_user_id);

-- RLS policies for experience shares
CREATE POLICY "Anyone can view experience shares" ON public.experience_shares FOR SELECT USING (true);
CREATE POLICY "Users can create their own shares" ON public.experience_shares FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own shares" ON public.experience_shares FOR UPDATE USING (auth.uid() = user_id);

-- RLS policies for event itineraries (admins can manage, everyone can read)
CREATE POLICY "Anyone can view itineraries" ON public.event_itineraries FOR SELECT USING (true);
CREATE POLICY "Admins can manage itineraries" ON public.event_itineraries FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = true)
);

-- RLS policies for itinerary items
CREATE POLICY "Anyone can view itinerary items" ON public.itinerary_items FOR SELECT USING (true);
CREATE POLICY "Admins can manage itinerary items" ON public.itinerary_items FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND is_admin = true)
);
