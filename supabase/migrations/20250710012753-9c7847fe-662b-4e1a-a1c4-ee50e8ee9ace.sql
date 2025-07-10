-- Create forms table for admin-created custom forms
CREATE TABLE public.forms (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  include_tshirt_options BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create form_fields table for individual form questions
CREATE TABLE public.form_fields (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  form_id UUID NOT NULL REFERENCES public.forms(id) ON DELETE CASCADE,
  field_type TEXT NOT NULL, -- 'text', 'textarea', 'select', 'radio', 'checkbox', 'file', 'tshirt'
  label TEXT NOT NULL,
  placeholder TEXT,
  required BOOLEAN DEFAULT FALSE,
  options JSONB DEFAULT '[]'::jsonb, -- For select/radio/checkbox options
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create form_responses table for customer submissions
CREATE TABLE public.form_responses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  form_id UUID NOT NULL REFERENCES public.forms(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id),
  event_id UUID REFERENCES public.events(id),
  response_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Add form_id to events table
ALTER TABLE public.events ADD COLUMN form_id UUID REFERENCES public.forms(id);

-- Enable RLS on new tables
ALTER TABLE public.forms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.form_fields ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.form_responses ENABLE ROW LEVEL SECURITY;

-- RLS Policies for forms
CREATE POLICY "Admins can manage forms"
ON public.forms
FOR ALL
USING (EXISTS (
  SELECT 1 FROM public.profiles 
  WHERE id = auth.uid() AND is_admin = true
));

CREATE POLICY "Anyone can view forms"
ON public.forms
FOR SELECT
USING (true);

-- RLS Policies for form_fields
CREATE POLICY "Admins can manage form fields"
ON public.form_fields
FOR ALL
USING (EXISTS (
  SELECT 1 FROM public.profiles 
  WHERE id = auth.uid() AND is_admin = true
));

CREATE POLICY "Anyone can view form fields"
ON public.form_fields
FOR SELECT
USING (true);

-- RLS Policies for form_responses
CREATE POLICY "Users can submit their own responses"
ON public.form_responses
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own responses"
ON public.form_responses
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all responses"
ON public.form_responses
FOR SELECT
USING (EXISTS (
  SELECT 1 FROM public.profiles 
  WHERE id = auth.uid() AND is_admin = true
));

-- Create updated_at trigger for forms
CREATE TRIGGER update_forms_updated_at
  BEFORE UPDATE ON public.forms
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();