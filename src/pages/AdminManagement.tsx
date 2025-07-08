import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, Crown, Ghost, Eye, Wand2, User, Mail, Plus, X, UserPlus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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

interface AllUser {
  id: string;
  full_name: string;
  email: string;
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
  const [searchResults, setSearchResults] = useState<AllUser[]>([]);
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

  // Fetch admin users with their roles and emails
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

        // Get profile data for each admin user
        const adminUsersData: AdminUser[] = [];
        
        for (const roleRecord of adminRoles) {
          // Get profile data
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', roleRecord.user_id)
            .single();

          // Get email from auth.users
          const { data: authUser } = await supabase.auth.admin.getUserById(roleRecord.user_id);

          if (profile && authUser.user) {
            adminUsersData.push({
              id: profile.id,
              full_name: profile.full_name || 'Unknown User',
              email: authUser.user.email || 'No email',
              created_at: profile.created_at,
              role: roleRecord.role
            });
          }
        }

        // Apply search filter
        const filteredUsers = adminUsersData.filter(user =>
          user.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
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
      const { data: profiles } = await supabase
        .from('profiles')
        .select('*')
        .ilike('full_name', `%${query}%`);

      if (profiles) {
        const searchResultsData: AllUser[] = [];
        
        for (const profile of profiles) {
          // Get email from auth.users
          const { data: authUser } = await supabase.auth.admin.getUserById(profile.id);
          
          if (authUser.user) {
            searchResultsData.push({
              id: profile.id,
              full_name: profile.full_name || 'Unknown User',
              email: authUser.user.email || 'No email',
              created_at: profile.created_at
            });
          }
        }
        
        setSearchResults(searchResultsData);
      }
    } catch (error) {
      console.error('Error searching users:', error);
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

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'supernatural_overlord': return <Crown className="w-4 h-4" />;
      case 'spectral_admin': return <Ghost className="w-4 h-4" />;
      case 'phantom_moderator': return <Eye className="w-4 h-4" />;
      case 'trusted_entity': return <Wand2 className="w-4 h-4" />;
      default: return <User className="w-4 h-4" />;
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'supernatural_overlord': return '🦇 Overlord';
      case 'spectral_admin': return '🧙 Oracle';
      case 'phantom_moderator': return '👻 Phantom';
      case 'trusted_entity': return '🕵️ Spectre';
      default: return '🧍 Guest';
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
          description: `User role changed to ${getRoleLabel(newRole)}`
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
                  onClick={() => navigate(-1)}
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
                    <Button className="flex items-center space-x-2">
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
                                <div className="text-sm text-muted-foreground">{searchUser.email}</div>
                              </div>
                              <div className="flex space-x-1">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => addUserToAdmin(searchUser.id, 'trusted_entity')}
                                  className="text-xs"
                                >
                                  🕵️ Spectre
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => addUserToAdmin(searchUser.id, 'phantom_moderator')}
                                  className="text-xs"
                                >
                                  👻 Phantom
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => addUserToAdmin(searchUser.id, 'spectral_admin')}
                                  className="text-xs"
                                >
                                  🧙 Oracle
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
                <CardTitle>User Management</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="text-center py-8">Loading users...</div>
                ) : adminUsers.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No admin users found. Use the "Add User" button to promote users.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {adminUsers.map((adminUser) => (
                      <div
                        key={adminUser.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50"
                      >
                        {/* User Info */}
                        <div className="flex-1 grid grid-cols-4 gap-4">
                          <div className="flex items-center space-x-3">
                            {getRoleIcon(adminUser.role)}
                            <div>
                              <div className="font-medium">{adminUser.full_name}</div>
                              {adminUser.id === user?.id && (
                                <Badge variant="secondary" className="text-xs">You</Badge>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Mail className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm">{adminUser.email}</span>
                          </div>
                          
                          <div className="text-sm text-muted-foreground">
                            {formatAustralianDate(adminUser.created_at)}
                          </div>
                          
                          {/* Role Selection Buttons */}
                          <div className="flex space-x-1">
                            {adminUser.id !== user?.id && (
                              <>
                                <Button
                                  size="sm"
                                  variant={adminUser.role === 'trusted_entity' ? 'default' : 'outline'}
                                  onClick={() => updateUserRole(adminUser.id, 'trusted_entity')}
                                  className="text-xs"
                                >
                                  🕵️ Spectre
                                </Button>
                                <Button
                                  size="sm"
                                  variant={adminUser.role === 'phantom_moderator' ? 'default' : 'outline'}
                                  onClick={() => updateUserRole(adminUser.id, 'phantom_moderator')}
                                  className="text-xs"
                                >
                                  👻 Phantom
                                </Button>
                                <Button
                                  size="sm"
                                  variant={adminUser.role === 'spectral_admin' ? 'default' : 'outline'}
                                  onClick={() => updateUserRole(adminUser.id, 'spectral_admin')}
                                  className="text-xs"
                                >
                                  🧙 Oracle
                                </Button>
                              </>
                            )}
                            {adminUser.role === 'supernatural_overlord' && (
                              <Badge variant="default" className="text-xs">🦇 Overlord</Badge>
                            )}
                          </div>
                        </div>

                        {/* Remove Button */}
                        {adminUser.id !== user?.id && (
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="ml-2 text-destructive hover:text-destructive">
                                <X className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Remove User Access</AlertDialogTitle>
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
                    ))}
                  </div>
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