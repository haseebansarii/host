import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, CreditCard, Calendar, Search, DollarSign, ExternalLink, ArrowRight, CalendarDays, Plus, ShoppingBag, Package } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";

const AdminDashboard = () => {
  const { user, loading, isAdmin } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");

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

  // Mock data for demonstration
  const mockCustomers = [
    { id: 1, name: "John Smith", email: "john@example.com", events: 2, totalSpent: 5600, status: "Active" },
    { id: 2, name: "Sarah Johnson", email: "sarah@example.com", events: 1, totalSpent: 2400, status: "Active" },
    { id: 3, name: "Mike Wilson", email: "mike@example.com", events: 1, totalSpent: 3200, status: "Pending" },
  ];

  // Mock payments sorted by date (most recent first)
  const mockPayments = [
    { id: 3, customerId: 3, customer: "Mike Wilson", event: "USA Road Trip", amount: 800, date: "15 December, 2025", status: "Pending", invoice: "INV-2024-003" },
    { id: 2, customerId: 2, customer: "Sarah Johnson", event: "Tasmania Getaway", amount: 800, date: "14 December, 2025", status: "Completed", invoice: "INV-2024-002" },
    { id: 1, customerId: 1, customer: "John Smith", event: "Tasmania Getaway", amount: 800, date: "13 December, 2025", status: "Completed", invoice: "INV-2024-001" },
  ];

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage your paranormal holiday business</p>
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Quick Action
            </Button>
          </div>

          {/* Key Metrics Cards - Swapped positions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">127</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>

            {/* Payment Plans moved to second position */}
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Payment Plans</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">23</div>
                <p className="text-xs text-muted-foreground">Active plans</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">84</div>
                <p className="text-xs text-muted-foreground">+8% from last month</p>
              </CardContent>
            </Card>

            {/* Total Revenue moved to far right */}
            <Card className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$45,231</div>
                <p className="text-xs text-muted-foreground">+20% from last month</p>
              </CardContent>
            </Card>
          </div>

          {/* Management Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Link to="/admin/customers">
              <Card className="bg-card border-border hover:bg-muted/30 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Customer Management
                  </CardTitle>
                  <CardContent className="px-0">
                    <p className="text-muted-foreground">Manage customer profiles and accounts</p>
                  </CardContent>
                </CardHeader>
              </Card>
            </Link>

            <Link to="/admin/bookings">
              <Card className="bg-card border-border hover:bg-muted/30 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Booking Management
                  </CardTitle>
                  <CardContent className="px-0">
                    <p className="text-muted-foreground">View and manage event bookings</p>
                  </CardContent>
                </CardHeader>
              </Card>
            </Link>

            <Link to="/admin/payment-plans">
              <Card className="bg-card border-border hover:bg-muted/30 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground flex items-center">
                    <CreditCard className="w-5 h-5 mr-2" />
                    Payment Plans
                  </CardTitle>
                  <CardContent className="px-0">
                    <p className="text-muted-foreground">Manage customer payment schedules</p>
                  </CardContent>
                </CardHeader>
              </Card>
            </Link>

            <Link to="/admin/store">
              <Card className="bg-card border-border hover:bg-muted/30 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground flex items-center">
                    <ShoppingBag className="w-5 h-5 mr-2" />
                    Store Management
                  </CardTitle>
                  <CardContent className="px-0">
                    <p className="text-muted-foreground">Manage products and inventory</p>
                  </CardContent>
                </CardHeader>
              </Card>
            </Link>

            <Link to="/admin/events">
              <Card className="bg-card border-border hover:bg-muted/30 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Event Management
                  </CardTitle>
                  <CardContent className="px-0">
                    <p className="text-muted-foreground">Create and manage paranormal events with detailed itineraries</p>
                  </CardContent>
                </CardHeader>
              </Card>
            </Link>

            <Link to="/admin/merchandise">
              <Card className="bg-card border-border hover:bg-muted/30 transition-colors cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground flex items-center">
                    <Package className="w-5 h-5 mr-2" />
                    Merchandise
                  </CardTitle>
                  <CardContent className="px-0">
                    <p className="text-muted-foreground">Manage paranormal merchandise</p>
                  </CardContent>
                </CardHeader>
              </Card>
            </Link>
          </div>

          {/* Recent Sales */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Recent Sales (Latest First)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { id: "INV-003", customer: "Mike Wilson", amount: "$3,200", date: "2 days ago", event: "USA Road Trip" },
                  { id: "INV-002", customer: "Sarah Johnson", amount: "$2,400", date: "5 days ago", event: "Tasmania Getaway" },
                  { id: "INV-001", customer: "John Smith", amount: "$5,600", date: "1 week ago", event: "Premium Package" },
                ].map((sale) => (
                  <div key={sale.id} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{sale.id}</p>
                      <Link 
                        to={`/admin/customer/1`}
                        className="text-sm text-primary hover:underline cursor-pointer"
                      >
                        {sale.customer}
                      </Link>
                      <p className="text-sm text-muted-foreground">{sale.event}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">{sale.amount}</p>
                      <p className="text-sm text-muted-foreground">{sale.date}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Active Bookings */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Active Bookings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { customer: "Emma Davis", event: "Tasmania Getaway", date: "Feb 12, 2026", status: "Confirmed", payment: "Paid" },
                  { customer: "Robert Chen", event: "USA Road Trip", date: "Nov 6, 2026", status: "Pending", payment: "Deposit" },
                  { customer: "Lisa Thompson", event: "Tasmania Getaway", date: "Feb 12, 2026", status: "Confirmed", payment: "Payment Plan" },
                ].map((booking, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                    <div>
                      <Link 
                        to={`/admin/customer/${index + 1}`}
                        className="font-medium text-primary hover:underline cursor-pointer"
                      >
                        {booking.customer}
                      </Link>
                      <p className="text-sm text-muted-foreground">{booking.event}</p>
                      <p className="text-sm text-muted-foreground">{booking.date}</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        booking.status === 'Confirmed' 
                          ? 'bg-green-500/20 text-green-500' 
                          : 'bg-yellow/20 text-yellow'
                      }`}>
                        {booking.status}
                      </span>
                      <p className="text-sm text-muted-foreground mt-1">{booking.payment}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminDashboard;
