
-- Create waitlist_submissions table
CREATE TABLE public.waitlist_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  event_name TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add Row Level Security (RLS)
ALTER TABLE public.waitlist_submissions ENABLE ROW LEVEL SECURITY;

-- Create policy for admin access (assuming admins have is_admin = true in profiles)
CREATE POLICY "Admins can view all waitlist submissions" 
  ON public.waitlist_submissions 
  FOR SELECT 
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE profiles.id = auth.uid() 
      AND profiles.is_admin = true
    )
  );

-- Allow anyone to insert waitlist submissions (for public forms)
CREATE POLICY "Anyone can submit waitlist entries" 
  ON public.waitlist_submissions 
  FOR INSERT 
  WITH CHECK (true);

-- Create unique constraint to prevent duplicate email submissions for same event
ALTER TABLE public.waitlist_submissions 
ADD CONSTRAINT unique_email_per_event 
UNIQUE (email, event_name);
