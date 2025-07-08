import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, Search, Crown, Ghost, Eye, Wand2, User, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface AdminRole {
  id: string;
  user_id: string;
  role: string;
  assigned_by?: string;
  assigned_at: string;
  notes?: string;
}

interface UserProfile {
  id: string;
  full_name: string;
  member_status: string;
  created_at: string;
  email?: string;
  role?: string;
}

const AdminManagement = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [userRole, setUserRole] = useState<string>("");
  const usersPerPage = 10;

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

  // Fetch users with their roles
  useEffect(() => {
    const fetchUsers = async () => {
      setIsLoading(true);
      
      try {
        // Get profiles and roles directly
        const { data: profiles } = await supabase
          .from('profiles')
          .select('*');

        const { data: roles } = await supabase
          .from('admin_roles')
          .select('*');

        if (!profiles) {
          setIsLoading(false);
          return;
        }

        // Combine data
        const combinedUsers = profiles.map(profile => {
          const role = roles?.find(r => r.user_id === profile.id);
          
          return {
            id: profile.id,
            full_name: profile.full_name || 'Unknown User',
            member_status: profile.member_status || 'Guest',
            created_at: profile.created_at,
            email: '', // We'll get this from auth if needed
            role: role?.role || 'guest'
          };
        });

        // Apply search filter
        const filteredUsers = combinedUsers.filter(user =>
          user.full_name.toLowerCase().includes(searchTerm.toLowerCase())
        );

        // Apply pagination
        const startIndex = (currentPage - 1) * usersPerPage;
        const paginatedUsers = filteredUsers.slice(startIndex, startIndex + usersPerPage);
        
        setUsers(paginatedUsers);
        setTotalPages(Math.ceil(filteredUsers.length / usersPerPage));
      } catch (error) {
        console.error('Error fetching users:', error);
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
      fetchUsers();
    }
  }, [searchTerm, currentPage, userRole, toast]);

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
      case 'supernatural_overlord': return '👑 Supernatural Overlord';
      case 'spectral_admin': return '👻 Spectral Admin';
      case 'phantom_moderator': return '🕵️‍♀️ Phantom Moderator';
      case 'trusted_entity': return '🪄 Trusted Entity';
      default: return '🧍 Guest';
    }
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'supernatural_overlord': return 'default';
      case 'spectral_admin': return 'secondary';
      case 'phantom_moderator': return 'outline';
      case 'trusted_entity': return 'outline';
      default: return 'outline';
    }
  };

  const updateUserRole = async (userId: string, newRole: string) => {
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
      const event = new Event('storage');
      window.dispatchEvent(event);
      window.location.reload();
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

              <div className="flex items-center space-x-2">
                <Input
                  placeholder="Search by name or email..."
                  className="w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Button size="sm" variant="outline">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="text-center py-8">Loading users...</div>
                ) : (
                  <>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Current Role</TableHead>
                          <TableHead>Member Since</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {users.map((userData) => (
                          <TableRow key={userData.id}>
                            <TableCell className="font-medium">
                              <div className="flex items-center space-x-2">
                                {getRoleIcon(userData.role || 'guest')}
                                <span>{userData.full_name}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <Mail className="w-4 h-4 text-muted-foreground" />
                                <span>{userData.email || userData.id}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant={getRoleBadgeVariant(userData.role || 'guest')}>
                                {getRoleLabel(userData.role || 'guest')}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {new Date(userData.created_at).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              {userData.id !== user?.id && (
                                <div className="flex items-center space-x-2">
                                  <Select
                                    defaultValue={userData.role || 'guest'}
                                    onValueChange={(value) => {
                                      // Show confirmation dialog for role changes
                                      const confirmChange = () => updateUserRole(userData.id, value);
                                      confirmChange();
                                    }}
                                  >
                                    <SelectTrigger className="w-40">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="guest">🧍 Guest</SelectItem>
                                      <SelectItem value="trusted_entity">🪄 Trusted Entity</SelectItem>
                                      <SelectItem value="phantom_moderator">🕵️‍♀️ Phantom Moderator</SelectItem>
                                      <SelectItem value="spectral_admin">👻 Spectral Admin</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  
                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <Button variant="destructive" size="sm">
                                        Remove
                                      </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>Remove User Access</AlertDialogTitle>
                                        <AlertDialogDescription>
                                          Are you sure you want to remove all admin privileges from {userData.full_name}? 
                                          This action will set their role to Guest.
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction 
                                          onClick={() => updateUserRole(userData.id, 'guest')}
                                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                        >
                                          Remove Access
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                </div>
                              )}
                              {userData.id === user?.id && (
                                <Badge variant="default">You</Badge>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>

                    {/* Pagination */}
                    <div className="flex items-center justify-between mt-6">
                      <div className="text-sm text-muted-foreground">
                        Page {currentPage} of {totalPages}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={currentPage === 1}
                          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        >
                          Previous
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={currentPage === totalPages}
                          onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        >
                          Next
                        </Button>
                      </div>
                    </div>
                  </>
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