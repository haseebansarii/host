
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, CreditCard, Calendar, Search, DollarSign, ExternalLink, ArrowRight, ChevronUp, ChevronDown } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";

const AdminDashboard = () => {
  const { user, loading, isAdmin } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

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

  // Mock data for demonstration - sorted by date/invoice in descending order
  const mockCustomers = [
    { id: 1, name: "John Smith", email: "john@example.com", events: 2, totalSpent: 5600, status: "Active" },
    { id: 2, name: "Sarah Johnson", email: "sarah@example.com", events: 1, totalSpent: 2400, status: "Active" },
    { id: 3, name: "Mike Wilson", email: "mike@example.com", events: 1, totalSpent: 3200, status: "Pending" },
  ];

  // Recent sales sorted by date (descending) - most recent first
  const [mockPayments, setMockPayments] = useState([
    { id: 3, customerId: 3, customer: "Mike Wilson", event: "USA Road Trip", amount: 800, date: "2025-12-16", dateDisplay: "16 December, 2025", status: "Pending", invoice: "INV-2024-003" },
    { id: 1, customerId: 1, customer: "John Smith", event: "Tasmania Getaway", amount: 800, date: "2025-12-15", dateDisplay: "15 December, 2025", status: "Completed", invoice: "INV-2024-001" },
    { id: 2, customerId: 2, customer: "Sarah Johnson", event: "Tasmania Getaway", amount: 800, date: "2025-12-14", dateDisplay: "14 December, 2025", status: "Completed", invoice: "INV-2024-002" },
  ]);

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    const sortedPayments = [...mockPayments].sort((a, b) => {
      let aValue = a[key];
      let bValue = b[key];

      // Handle different data types
      if (key === 'amount') {
        aValue = Number(aValue);
        bValue = Number(bValue);
      } else if (key === 'date') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setMockPayments(sortedPayments);
    setSortConfig({ key, direction });
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <ChevronUp className="w-4 h-4 text-muted-foreground opacity-50" />;
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="w-4 h-4 text-primary" />
      : <ChevronDown className="w-4 h-4 text-primary" />;
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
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

          {/* Stats Overview - Made clickable with icons */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Link to="/admin/customers">
              <Card className="bg-card border-border animate-slide-in hover:bg-muted/30 transition-colors cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Total Customers</p>
                      <p className="text-2xl font-bold text-foreground">156</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-8 h-8 text-primary" />
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link to="/admin/bookings">
              <Card className="bg-card border-border animate-slide-in animate-delay-200 hover:bg-muted/30 transition-colors cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Active Bookings</p>
                      <p className="text-2xl font-bold text-foreground">42</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-8 h-8 text-primary" />
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-400">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Revenue</p>
                    <p className="text-2xl font-bold text-foreground">$127,400</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Link to="/admin/payment-plans">
              <Card className="bg-card border-border animate-slide-in animate-delay-600 hover:bg-muted/30 transition-colors cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Payment Plans</p>
                      <p className="text-2xl font-bold text-foreground">8</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CreditCard className="w-8 h-8 text-primary" />
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Management Tools */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Link to="/admin/customers">
              <Card className="bg-card border-border animate-fade-in-up hover:bg-muted/30 transition-colors cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Users className="w-8 h-8 text-primary" />
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">Member Management</h3>
                        <p className="text-muted-foreground">View and manage all customer accounts</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link to="/admin/event-management">
              <Card className="bg-card border-border animate-fade-in-up hover:bg-muted/30 transition-colors cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Calendar className="w-8 h-8 text-primary" />
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">Event Management</h3>
                        <p className="text-muted-foreground">Create events with detailed itineraries</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Search Results */}
          {searchTerm && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Search Results</h2>
              <Card className="bg-card border-border">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b border-border">
                        <tr>
                          <th className="text-left p-4 text-muted-foreground text-sm">Customer</th>
                          <th className="text-left p-4 text-muted-foreground text-sm">Events</th>
                          <th className="text-left p-4 text-muted-foreground text-sm">Total</th>
                          <th className="text-left p-4 text-muted-foreground text-sm">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredCustomers.map((customer) => (
                          <tr key={customer.id} className="border-b border-border hover:bg-muted/30">
                            <td className="p-4">
                              <div>
                                <Link 
                                  to={`/admin/customer/${customer.id}`}
                                  className="font-medium text-foreground hover:text-primary transition-colors cursor-pointer"
                                >
                                  {customer.name}
                                </Link>
                                <p className="text-sm text-muted-foreground">{customer.email}</p>
                              </div>
                            </td>
                            <td className="p-4 text-foreground">{customer.events}</td>
                            <td className="p-4 text-foreground">${customer.totalSpent}</td>
                            <td className="p-4">
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                customer.status === 'Active' 
                                  ? 'bg-green-500/20 text-green-500' 
                                  : 'bg-yellow/20 text-yellow'
                              }`}>
                                {customer.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Recent Sales - Full Width */}
          <div className="w-full">
            <h2 className="text-2xl font-semibold text-foreground flex items-center mb-6">
              <CreditCard className="w-6 h-6 mr-2" />
              Recent Sales
            </h2>
            
            <Card className="bg-card border-border animate-fade-in-up">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="border-b border-border">
                      <tr>
                        <th className="text-left p-4 text-muted-foreground text-sm">
                          <button 
                            onClick={() => handleSort('invoice')}
                            className="flex items-center space-x-1 hover:text-foreground transition-colors"
                          >
                            <span>Invoice</span>
                            {getSortIcon('invoice')}
                          </button>
                        </th>
                        <th className="text-left p-4 text-muted-foreground text-sm">
                          <button 
                            onClick={() => handleSort('date')}
                            className="flex items-center space-x-1 hover:text-foreground transition-colors"
                          >
                            <span>Date</span>
                            {getSortIcon('date')}
                          </button>
                        </th>
                        <th className="text-left p-4 text-muted-foreground text-sm">
                          <button 
                            onClick={() => handleSort('customer')}
                            className="flex items-center space-x-1 hover:text-foreground transition-colors"
                          >
                            <span>Customer</span>
                            {getSortIcon('customer')}
                          </button>
                        </th>
                        <th className="text-left p-4 text-muted-foreground text-sm">
                          <button 
                            onClick={() => handleSort('event')}
                            className="flex items-center space-x-1 hover:text-foreground transition-colors"
                          >
                            <span>Event</span>
                            {getSortIcon('event')}
                          </button>
                        </th>
                        <th className="text-left p-4 text-muted-foreground text-sm">
                          <button 
                            onClick={() => handleSort('amount')}
                            className="flex items-center space-x-1 hover:text-foreground transition-colors"
                          >
                            <span>Amount</span>
                            {getSortIcon('amount')}
                          </button>
                        </th>
                        <th className="text-left p-4 text-muted-foreground text-sm">
                          <button 
                            onClick={() => handleSort('status')}
                            className="flex items-center space-x-1 hover:text-foreground transition-colors"
                          >
                            <span>Status</span>
                            {getSortIcon('status')}
                          </button>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockPayments.map((payment) => (
                        <tr key={payment.id} className="border-b border-border hover:bg-muted/30">
                          <td className="p-4 text-foreground font-medium">{payment.invoice}</td>
                          <td className="p-4 text-foreground">{payment.dateDisplay}</td>
                          <td className="p-4">
                            <Link 
                              to={`/admin/customer/${payment.customerId}`}
                              className="font-medium text-foreground hover:text-primary transition-colors cursor-pointer"
                            >
                              {payment.customer}
                            </Link>
                          </td>
                          <td className="p-4 text-muted-foreground text-sm">{payment.event}</td>
                          <td className="p-4 text-foreground font-semibold">${payment.amount}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              payment.status === 'Completed' 
                                ? 'bg-green-500/20 text-green-500' 
                                : 'bg-yellow/20 text-yellow'
                            }`}>
                              {payment.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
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
