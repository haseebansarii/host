
-- Add edit/delete timestamps to comments table (only if columns don't exist)
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'comments' AND column_name = 'updated_at') THEN
        ALTER TABLE public.comments ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT now();
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'comments' AND column_name = 'is_deleted') THEN
        ALTER TABLE public.comments ADD COLUMN is_deleted BOOLEAN DEFAULT false;
    END IF;
END $$;

-- Add edit/delete timestamps to comment_replies table (only if columns don't exist)
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'comment_replies' AND column_name = 'updated_at') THEN
        ALTER TABLE public.comment_replies ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT now();
    END IF;
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'comment_replies' AND column_name = 'is_deleted') THEN
        ALTER TABLE public.comment_replies ADD COLUMN is_deleted BOOLEAN DEFAULT false;
    END IF;
END $$;

-- Create comment_reactions table for individual comment reactions (only if it doesn't exist)
CREATE TABLE IF NOT EXISTS public.comment_reactions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  comment_id UUID REFERENCES public.comments(id) ON DELETE CASCADE,
  reply_id UUID REFERENCES public.comment_replies(id) ON DELETE CASCADE,
  reaction_type TEXT NOT NULL CHECK (reaction_type IN ('like', 'love', 'laugh', 'sad', 'angry')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT comment_reactions_target_check CHECK (
    (comment_id IS NOT NULL AND reply_id IS NULL) OR 
    (comment_id IS NULL AND reply_id IS NOT NULL)
  ),
  UNIQUE(user_id, comment_id, reaction_type),
  UNIQUE(user_id, reply_id, reaction_type)
);

-- Enable RLS on comment_reactions
ALTER TABLE public.comment_reactions ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist and recreate them
DROP POLICY IF EXISTS "Users can view all comment reactions" ON public.comment_reactions;
DROP POLICY IF EXISTS "Users can create comment reactions" ON public.comment_reactions;
DROP POLICY IF EXISTS "Users can delete their own comment reactions" ON public.comment_reactions;

-- Create policies for comment_reactions
CREATE POLICY "Users can view all comment reactions" 
  ON public.comment_reactions 
  FOR SELECT 
  USING (true);

CREATE POLICY "Users can create comment reactions" 
  ON public.comment_reactions 
  FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own comment reactions" 
  ON public.comment_reactions 
  FOR DELETE 
  USING (auth.uid() = user_id);

-- Update events table with proper dates and locations
UPDATE public.events SET 
  start_date = '2025-06-27',
  location = 'California, Nevada'
WHERE location ILIKE '%usa%' OR location ILIKE '%america%';

UPDATE public.events SET 
  start_date = '2025-07-15', 
  location = 'Hobart, Port Arthur'
WHERE location ILIKE '%tasmania%';
