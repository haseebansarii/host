-- Create enum for paranormal-themed admin roles
CREATE TYPE public.admin_role AS ENUM (
  'supernatural_overlord',
  'spectral_admin', 
  'phantom_moderator',
  'trusted_entity',
  'guest'
);

-- Create admin_roles table for role management
CREATE TABLE public.admin_roles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  role admin_role NOT NULL DEFAULT 'guest',
  assigned_by UUID REFERENCES public.profiles(id),
  assigned_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.admin_roles ENABLE ROW LEVEL SECURITY;

-- Create policies for admin roles
CREATE POLICY "Super admins can view all roles" 
ON public.admin_roles 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.admin_roles ar 
    WHERE ar.user_id = auth.uid() 
    AND ar.role = 'supernatural_overlord'
  )
);

CREATE POLICY "Super admins can manage all roles" 
ON public.admin_roles 
FOR ALL
USING (
  EXISTS (
    SELECT 1 FROM public.admin_roles ar 
    WHERE ar.user_id = auth.uid() 
    AND ar.role = 'supernatural_overlord'
  )
);

-- Function to check admin roles
CREATE OR REPLACE FUNCTION public.has_admin_role(_user_id UUID, _role admin_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Function to get user role
CREATE OR REPLACE FUNCTION public.get_user_role(_user_id UUID)
RETURNS admin_role
LANGUAGE SQL
STABLE
SECURITY DEFINER
AS $$
  SELECT COALESCE(
    (SELECT role FROM public.admin_roles WHERE user_id = _user_id),
    'guest'::admin_role
  )
$$;

-- Migrate existing admin users
INSERT INTO public.admin_roles (user_id, role, assigned_at)
SELECT 
  id,
  CASE 
    WHEN full_name = 'Rob Coad' THEN 'supernatural_overlord'::admin_role
    WHEN is_admin = true THEN 'spectral_admin'::admin_role
    ELSE 'guest'::admin_role
  END,
  created_at
FROM public.profiles
ON CONFLICT (user_id) DO NOTHING;

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_admin_roles_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_admin_roles_updated_at
  BEFORE UPDATE ON public.admin_roles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_admin_roles_updated_at();