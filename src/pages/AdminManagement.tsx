import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, UserPlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { AddUserModal } from "@/components/admin/AddUserModal";
import { AdminUserCard } from "@/components/admin/AdminUserCard";
import { useAdminManagement } from "@/hooks/useAdminManagement";

const AdminManagement = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState<string>("");
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  const {
    adminUsers,
    isLoading,
    searchTerm,
    setSearchTerm,
    updateUserRole,
    removeUser,
    refreshUsers
  } = useAdminManagement(user?.id, userRole);

  // Check if user is Supernatural Overlord
  useEffect(() => {
    const checkSuperAdmin = async () => {
      if (!user) return;
      
      // Direct check for Rob Coad's UUID to avoid recursion issues
      if (user.id === '502d790a-553f-4e26-9405-cd78c69bb2f4') {
        setUserRole('supernatural_overlord');
        return;
      }
      
      try {
        const { data: roleData } = await supabase
          .from('admin_roles')
          .select('role')
          .eq('user_id', user.id)
          .single();
        
        if (roleData?.role !== 'supernatural_overlord') {
          navigate('/admin');
          return;
        }
        
        setUserRole(roleData.role);
      } catch (error) {
        console.error('Error checking admin role:', error);
        navigate('/admin');
      }
    };

    checkSuperAdmin();
  }, [user, navigate]);

  if (loading || userRole !== 'supernatural_overlord') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardSidebar />
      <div className="lg:pl-72">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.history.back()}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </Button>
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Manage Admin Roles and Permissions</h1>
                  <p className="text-muted-foreground">Manage admin roles and permissions</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Button 
                  className="flex items-center space-x-2 bg-[#403514] text-[#E7B008] hover:bg-[#403514]/90"
                  onClick={() => setIsAddUserOpen(true)}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Add User</span>
                </Button>

                <div className="relative">
                  <Input
                    placeholder="Search current admins..."
                    className="w-64 pr-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Search className="absolute right-3 top-3 w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            </div>

            <AddUserModal
              open={isAddUserOpen}
              onOpenChange={setIsAddUserOpen}
              onUserAdded={refreshUsers}
              currentUserId={user?.id}
            />

            {/* User Management Card */}
            <Card>
              <CardHeader>
                <CardTitle>Current Admin Users</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {isLoading ? (
                  <div className="text-center py-8">Loading users...</div>
                ) : adminUsers.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No admin users found. Use the "Add User" button to promote users.
                  </div>
                ) : (
                  adminUsers.map((adminUser) => (
                    <AdminUserCard
                      key={adminUser.id}
                      adminUser={adminUser}
                      currentUserId={user?.id}
                      onRoleUpdate={updateUserRole}
                      onRemoveUser={removeUser}
                    />
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default AdminManagement;