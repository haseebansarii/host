import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface AdminUser {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
  role: string;
}

export const useAdminManagement = (userId?: string, userRole?: string) => {
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const { toast } = useToast();

  const fetchAdminUsers = async () => {
    setIsLoading(true);
    
    try {
      // Always include Rob Coad as Super Admin
      const adminUsersData: AdminUser[] = [{
        id: '502d790a-553f-4e26-9405-cd78c69bb2f4',
        full_name: 'Rob Coad',
        email: 'rob@athleticahq.com.au',
        created_at: '2024-01-01T00:00:00Z',
        role: 'supernatural_overlord'
      }];

      // Get all other admin roles (excluding guest and Rob's duplicate)
      const { data: adminRoles } = await supabase
        .from('admin_roles')
        .select('*')
        .neq('role', 'guest')
        .neq('user_id', '502d790a-553f-4e26-9405-cd78c69bb2f4');

      if (adminRoles) {
        // Get profile data for each other admin user
        for (const roleRecord of adminRoles) {
          // Get profile data
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', roleRecord.user_id)
            .single();

          if (profile) {
            adminUsersData.push({
              id: profile.id,
              full_name: profile.full_name || 'Unknown User',
              email: 'admin@ghosttrails.com.au',
              created_at: profile.created_at,
              role: roleRecord.role
            });
          }
        }
      }

      // Apply search filter
      const filteredUsers = adminUsersData.filter(adminUser =>
        adminUser.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        adminUser.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
      
      setAdminUsers(filteredUsers);
    } catch (error) {
      console.error('Error fetching admin users:', error);
      toast({
        title: "Error fetching users",
        description: "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserRole = async (targetUserId: string, newRole: string) => {
    try {
      const { error } = await supabase
        .from('admin_roles')
        .upsert({
          user_id: targetUserId,
          role: newRole as any,
          assigned_by: userId,
          assigned_at: new Date().toISOString()
        });

      if (error) {
        toast({
          title: "Error updating role",
          description: error.message,
          variant: "destructive"
        });
      } else {
        const getRoleLabel = (role: string) => {
          switch (role) {
            case 'supernatural_overlord': return 'Super Admin';
            case 'spectral_admin': return 'Admin';
            case 'phantom_moderator': return 'Moderator';
            case 'trusted_entity': return 'Viewer';
            default: return 'Guest';
          }
        };

        const getRoleNumber = (role: string) => {
          switch (role) {
            case 'supernatural_overlord': return 4;
            case 'spectral_admin': return 3;
            case 'phantom_moderator': return 2;
            case 'trusted_entity': return 1;
            default: return 0;
          }
        };

        toast({
          title: "Role updated successfully",
          description: `User role changed to Level ${getRoleNumber(newRole)} - ${getRoleLabel(newRole)}`
        });
        
        // Refresh the users list
        fetchAdminUsers();
      }
    } catch (error) {
      console.error('Error updating role:', error);
      toast({
        title: "Error updating role",
        description: "Please try again later.",
        variant: "destructive"
      });
    }
  };

  const removeUser = async (targetUserId: string) => {
    try {
      const { error } = await supabase
        .from('admin_roles')
        .delete()
        .eq('user_id', targetUserId);

      if (error) {
        toast({
          title: "Error removing user",
          description: error.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "User removed successfully",
          description: "User access has been revoked"
        });
        
        fetchAdminUsers();
      }
    } catch (error) {
      console.error('Error removing user:', error);
      toast({
        title: "Error removing user",
        description: "Please try again later.",
        variant: "destructive"
      });
    }
  };

  useEffect(() => {
    if (userRole === 'supernatural_overlord') {
      fetchAdminUsers();
    }
  }, [searchTerm, userRole]);

  return {
    adminUsers,
    isLoading,
    searchTerm,
    setSearchTerm,
    updateUserRole,
    removeUser,
    refreshUsers: fetchAdminUsers
  };
};