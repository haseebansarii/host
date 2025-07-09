-- Enable RLS on events table and add admin policies
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- Allow admin users to manage events
CREATE POLICY "Admins can manage events" 
ON public.events 
FOR ALL 
USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() 
    AND profiles.is_admin = true
  )
);

-- Update existing events to use the new status system instead of published/draft
UPDATE public.events 
SET status = CASE 
  WHEN status = 'published' THEN 'live'
  WHEN status = 'draft' THEN 'eoi'
  ELSE COALESCE(status, 'eoi')
END
WHERE status IN ('published', 'draft') OR status IS NULL;