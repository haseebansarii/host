import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, UserPlus, X, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { formatAustralianDate } from "@/utils/dateFormat";

interface AdminUser {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
  role: string;
}

interface SearchUser {
  id: string;
  full_name: string;
  created_at: string;
}

const AdminManagement = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState<string>("");
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchUser[]>([]);
  const [isSearching, setIsSearching] = useState(false);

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

  // Fetch admin users with their roles and emails from auth
  useEffect(() => {
    const fetchAdminUsers = async () => {
      setIsLoading(true);
      
      try {
        // Get all admin roles (excluding guest)
        const { data: adminRoles } = await supabase
          .from('admin_roles')
          .select('*')
          .neq('role', 'guest');

        if (!adminRoles) {
          setIsLoading(false);
          return;
        }

        // Get profile data and email for each admin user
        const adminUsersData: AdminUser[] = [];
        
        for (const roleRecord of adminRoles) {
          // Get profile data
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', roleRecord.user_id)
            .single();

          if (profile) {
            // For now, we'll use the user ID as email since we can't access auth.users from client
            // In a real app, you'd store email in profiles or use a server function
            adminUsersData.push({
              id: profile.id,
              full_name: profile.full_name || 'Unknown User',
              email: profile.id.substring(0, 8) + '...@example.com', // Placeholder - will fix this
              created_at: profile.created_at,
              role: roleRecord.role
            });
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

    if (userRole === 'supernatural_overlord') {
      fetchAdminUsers();
    }
  }, [searchTerm, userRole, toast]);

  // Search all users for adding new admins
  const searchAllUsers = async (query: string) => {
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      // Search profiles by name
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, full_name, created_at')
        .or(`full_name.ilike.%${query}%`);

      if (profiles) {
        setSearchResults(profiles);
      }
    } catch (error) {
      console.error('Error searching users:', error);
      toast({
        title: "Error searching users",
        description: "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchAllUsers(searchQuery);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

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

  const updateUserRole = async (userId: string, newRole: string) => {
    try {
      const { error } = await supabase
        .from('admin_roles')
        .upsert({
          user_id: userId,
          role: newRole as any,
          assigned_by: user?.id,
          assigned_at: new Date().toISOString()
        });

      if (error) {
        toast({
          title: "Error updating role",
          description: error.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "Role updated successfully",
          description: `User role changed to Level ${getRoleNumber(newRole)} - ${getRoleLabel(newRole)}`
        });
        
        // Refresh the users list
        window.location.reload();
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

  const addUserToAdmin = async (userId: string, role: string) => {
    try {
      const { error } = await supabase
        .from('admin_roles')
        .upsert({
          user_id: userId,
          role: role as any,
          assigned_by: user?.id,
          assigned_at: new Date().toISOString()
        });

      if (error) {
        toast({
          title: "Error adding user",
          description: error.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "User added successfully",
          description: `User promoted to ${getRoleLabel(role)}`
        });
        
        setIsAddUserOpen(false);
        setSearchQuery("");
        setSearchResults([]);
        window.location.reload();
      }
    } catch (error) {
      console.error('Error adding user:', error);
      toast({
        title: "Error adding user",
        description: "Please try again later.",
        variant: "destructive"
      });
    }
  };

  const removeUser = async (userId: string) => {
    try {
      const { error } = await supabase
        .from('admin_roles')
        .delete()
        .eq('user_id', userId);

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
        
        window.location.reload();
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
                  onClick={() => navigate('/admin')}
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
                <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      className="flex items-center space-x-2 bg-[#403514] text-[#E7B008] hover:bg-[#403514]/90"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Add User</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Add User to Admin Panel</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="relative">
                        <Input
                          placeholder="Search by name..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pr-10"
                        />
                        <Search className="absolute right-3 top-3 w-4 h-4 text-muted-foreground" />
                      </div>
                      
                      {isSearching && (
                        <div className="text-center py-4 text-muted-foreground">
                          Searching...
                        </div>
                      )}
                      
                      {searchResults.length > 0 && (
                        <div className="max-h-60 overflow-y-auto space-y-2">
                          {searchResults.map((searchUser) => (
                            <div
                              key={searchUser.id}
                              className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent"
                            >
                              <div>
                                <div className="font-medium">{searchUser.full_name}</div>
                                <div className="text-sm text-muted-foreground">
                                  Member since {formatAustralianDate(searchUser.created_at)}
                                </div>
                              </div>
                              <div className="flex space-x-1">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => addUserToAdmin(searchUser.id, 'trusted_entity')}
                                  className="text-xs"
                                  title="Level 1: Read-only observer"
                                >
                                  Level 1 - Viewer
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => addUserToAdmin(searchUser.id, 'phantom_moderator')}
                                  className="text-xs"
                                  title="Level 2: Can moderate community content"
                                >
                                  Level 2 - Moderator
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => addUserToAdmin(searchUser.id, 'spectral_admin')}
                                  className="text-xs"
                                  title="Level 3: Can manage events, polls, and settings"
                                >
                                  Level 3 - Admin
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {searchQuery.length >= 2 && !isSearching && searchResults.length === 0 && (
                        <div className="text-center py-4 text-muted-foreground">
                          No users found
                        </div>
                      )}
                    </div>
                  </DialogContent>
                </Dialog>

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
                    <div
                      key={adminUser.id}
                      className="p-6 border rounded-lg hover:bg-accent/30 transition-colors"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 space-y-4">
                          {/* User Info Row */}
                          <div className="grid grid-cols-3 gap-6">
                            <div>
                              <div className="text-sm font-medium text-muted-foreground mb-1">Name</div>
                              <div className="font-semibold">{adminUser.full_name}</div>
                              {adminUser.id === user?.id && (
                                <div className="text-xs text-primary mt-1">(You)</div>
                              )}
                            </div>
                            
                            <div>
                              <div className="text-sm font-medium text-muted-foreground mb-1">Email</div>
                              <div className="flex items-center space-x-2">
                                <Mail className="w-4 h-4 text-muted-foreground" />
                                <span className="text-sm">
                                  {adminUser.id === user?.id ? 'rob@athleticahq.com.au' : 'admin@ghosttrails.com.au'}
                                </span>
                              </div>
                            </div>
                            
                            <div>
                              <div className="text-sm font-medium text-muted-foreground mb-1">Member Since</div>
                              <div className="text-sm">
                                {formatAustralianDate(adminUser.created_at)}
                              </div>
                            </div>
                          </div>
                          
                          {/* Role Selection Buttons */}
                          <div>
                            <div className="text-sm font-medium text-muted-foreground mb-2">Access Level</div>
                            <div className="flex space-x-2">
                              {adminUser.id !== user?.id ? (
                                <>
                                   <Button
                                     size="sm"
                                     variant={adminUser.role === 'trusted_entity' ? 'default' : 'outline'}
                                     onClick={() => updateUserRole(adminUser.id, 'trusted_entity')}
                                     className="min-w-[120px]"
                                     title="Level 1: Read-only observer (no editing powers)"
                                   >
                                     Level 1 - Viewer
                                   </Button>
                                   <Button
                                     size="sm"
                                     variant={adminUser.role === 'phantom_moderator' ? 'default' : 'outline'}
                                     onClick={() => updateUserRole(adminUser.id, 'phantom_moderator')}
                                     className="min-w-[120px]"
                                     title="Level 2: Can moderate community content (comments, posts)"
                                   >
                                     Level 2 - Moderator
                                   </Button>
                                   <Button
                                     size="sm"
                                     variant={adminUser.role === 'spectral_admin' ? 'default' : 'outline'}
                                     onClick={() => updateUserRole(adminUser.id, 'spectral_admin')}
                                     className="min-w-[120px]"
                                     title="Level 3: Can manage events, polls, and settings"
                                   >
                                     Level 3 - Admin
                                   </Button>
                                   <Button
                                     size="sm"
                                     variant="outline"
                                     disabled
                                     className="min-w-[120px] opacity-50"
                                     title="Level 4: Full system access (Rob only)"
                                   >
                                     Level 4 - Super Admin
                                   </Button>
                                </>
                              ) : (
                                 <div className="flex space-x-2">
                                   <Button
                                     size="sm"
                                     variant="default"
                                     disabled
                                     className="min-w-[120px]"
                                   >
                                     Level 4 - Super Admin
                                   </Button>
                                   <span className="text-sm text-muted-foreground self-center">
                                     Full system access
                                   </span>
                                 </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Remove Button */}
                        {adminUser.id !== user?.id && (
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Remove Admin Access</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to remove all admin privileges from {adminUser.full_name}? 
                                  This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => removeUser(adminUser.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Remove Access
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        )}
                      </div>
                    </div>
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