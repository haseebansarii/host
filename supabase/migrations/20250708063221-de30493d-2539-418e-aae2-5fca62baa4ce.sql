-- Fix infinite recursion in admin_roles table policies
-- First, drop existing problematic policies
DROP POLICY IF EXISTS "Super admins can view all roles" ON admin_roles;
DROP POLICY IF EXISTS "Super admins can manage all roles" ON admin_roles;

-- Create new policies that don't cause infinite recursion
-- Allow all authenticated users to view admin roles
CREATE POLICY "Allow authenticated users to view admin roles"
ON admin_roles
FOR SELECT
USING (auth.role() = 'authenticated');

-- Allow supernatural overlord to manage all roles (using direct UUID check to avoid recursion)
CREATE POLICY "Allow supernatural overlord to manage roles"
ON admin_roles
FOR ALL
USING (auth.uid() = '502d790a-553f-4e26-9405-cd78c69bb2f4'::uuid);

-- Insert Rob Coad as supernatural overlord (handle conflicts manually)
DO $$
BEGIN
  INSERT INTO admin_roles (user_id, role, assigned_at, assigned_by)
  VALUES ('502d790a-553f-4e26-9405-cd78c69bb2f4'::uuid, 'supernatural_overlord', now(), '502d790a-553f-4e26-9405-cd78c69bb2f4'::uuid);
EXCEPTION WHEN unique_violation THEN
  -- Role already exists, do nothing
  NULL;
END
$$;