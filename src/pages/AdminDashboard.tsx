
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Search, Users, ListChecks, Calendar, UsersRound, Mail } from "lucide-react";
import { Navigate, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useAdminData } from "@/hooks/useAdminData";
import AdminStats from "@/components/admin/AdminStats";
import ManagementTools from "@/components/admin/ManagementTools";
import CustomerSearch from "@/components/admin/CustomerSearch";
import RecentSales from "@/components/admin/RecentSales";

const AdminDashboard = () => {
  const { user, loading, isAdmin } = useAuth();
  const {
    searchTerm,
    setSearchTerm,
    sortConfig,
    mockPayments,
    filteredCustomers,
    handleSort
  } = useAdminData();

  // Redirect non-admin users
  if (!loading && (!user || !isAdmin)) {
    return <Navigate to="/login" replace />;
  }

  // Show loading state while checking auth
  if (loading) {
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
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage customers, bookings, and payments</p>
            </div>
            
            {/* Active search functionality */}
            <div className="flex items-center space-x-2">
              <Input 
                placeholder="Search customers..." 
                className="w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button size="sm" variant="outline">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <AdminStats />

          {/* Large Action Buttons - Side by Side Layout */}
          <div className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link to="/customer-management">
                <Card className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Mail className="w-8 h-8 text-white" />
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">Customer Management</h3>
                        <p className="text-muted-foreground">View and manage customer profiles</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link to="/admin/event-management">
                <Card className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Calendar className="w-8 h-8 text-white" />
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">Event Management</h3>
                        <p className="text-muted-foreground">Create and manage events with itineraries</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>

          <ManagementTools />
          <CustomerSearch 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filteredCustomers={filteredCustomers}
          />
          <RecentSales 
            payments={mockPayments}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default AdminDashboard;
