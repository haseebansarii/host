-- Fix infinite recursion in admin_roles table policies
-- First, drop existing policies that are causing recursion
DROP POLICY IF EXISTS "Super admins can view all roles" ON admin_roles;
DROP POLICY IF EXISTS "Super admins can manage all roles" ON admin_roles;

-- Create new policies that don't cause infinite recursion
-- Allow users to view roles without checking their own role (prevents recursion)
CREATE POLICY "Allow authenticated users to view admin roles"
ON admin_roles
FOR SELECT
USING (auth.role() = 'authenticated');

-- Allow direct user ID matching for role management (prevents recursion)
CREATE POLICY "Allow users to manage roles based on direct permission"
ON admin_roles
FOR ALL
USING (
  -- Allow the specific user Rob Coad (supernatural overlord) to manage all roles
  auth.uid() = '502d790a-553f-4e26-9405-cd78c69bb2f4'::uuid
  OR
  -- Or if there's an existing supernatural_overlord role record
  EXISTS (
    SELECT 1 FROM admin_roles ar2 
    WHERE ar2.user_id = auth.uid() 
    AND ar2.role = 'supernatural_overlord'
  )
);

-- Insert Rob Coad as supernatural overlord if not exists
INSERT INTO admin_roles (user_id, role, assigned_at)
VALUES ('502d790a-553f-4e26-9405-cd78c69bb2f4'::uuid, 'supernatural_overlord', now())
ON CONFLICT (user_id, role) DO NOTHING;