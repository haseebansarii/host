
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Search, Mail, ArrowLeft, Edit, Eye, Plus, Calendar, DollarSign, Clock } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { formatAustralianDate } from "@/utils/dateFormat";
import CustomerEditDialog from "@/components/admin/CustomerEditDialog";

const CustomerManagement = () => {
  const { user, loading, isAdmin } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const { toast } = useToast();
  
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
    { 
      id: 1, 
      name: "John Smith", 
      email: "john@example.com", 
      events: 2, 
      totalSpent: 5600, 
      status: "Active",
      phone: "+61 400-015-123",
      joinDate: "2025-01-15T00:00:00Z",
      lastActivity: "2025-12-20T00:00:00Z",
      eventHistory: [
        { id: 1, name: "Tasmania Getaway", date: "2025-12-15", status: "Completed" },
        { id: 2, name: "USA Road Trip", date: "2025-12-20", status: "Upcoming" }
      ]
    },
    { 
      id: 2, 
      name: "Sarah Johnson", 
      email: "sarah@example.com", 
      events: 1, 
      totalSpent: 2400, 
      status: "Active",
      phone: "+61 400-015-456",
      joinDate: "2025-03-22T00:00:00Z", 
      lastActivity: "2025-12-18T00:00:00Z",
      eventHistory: [
        { id: 3, name: "Tasmania Getaway", date: "2025-12-14", status: "Completed" }
      ]
    },
    { 
      id: 3, 
      name: "Mike Wilson", 
      email: "mike@example.com", 
      events: 1, 
      totalSpent: 3200, 
      status: "Pending",
      phone: "+61 400-015-789",
      joinDate: "2025-05-10T00:00:00Z",
      lastActivity: "2025-12-15T00:00:00Z",
      eventHistory: [
        { id: 4, name: "USA Road Trip", date: "2025-12-16", status: "Pending" }
      ]
    },
  ];

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setShowEditDialog(true);
  };

  const handleEmailCustomer = (customer) => {
    // Try mailto first, fallback to copy to clipboard
    const subject = "Message from Paranormal Tours Admin";
    const mailtoLink = `mailto:${customer.email}?subject=${encodeURIComponent(subject)}`;
    
    try {
      window.location.href = mailtoLink;
    } catch (error) {
      // Fallback: copy email to clipboard
      navigator.clipboard.writeText(customer.email).then(() => {
        toast({
          title: "Email Copied",
          description: `${customer.email} has been copied to your clipboard.`,
        });
      }).catch(() => {
        toast({
          title: "Email Address",
          description: customer.email,
        });
      });
    }
  };

  const handleViewEventDetails = (eventId) => {
    // Navigate to event details page
    console.log("Viewing event details for:", eventId);
    toast({
      title: "Event Details",
      description: "Opening event details...",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div className="flex items-center space-x-4">
              <Link to="/admin">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Customer Management</h1>
                <p className="text-muted-foreground">Manage all customer accounts and details</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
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
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Customer
              </Button>
            </div>
          </div>

          <CustomerEditDialog
            open={showEditDialog}
            onOpenChange={setShowEditDialog}
            customer={editingCustomer}
          />

          <div className="grid gap-4">
            {filteredCustomers.map((customer) => (
              <Card key={customer.id} className="bg-card border-border hover:bg-muted/30 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-foreground flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      {customer.name}
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        customer.status === 'Active' 
                          ? 'bg-green-500/20 text-green-500' 
                          : 'bg-yellow/20 text-yellow'
                      }`}>
                        {customer.status}
                      </span>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEmailCustomer(customer)}
                      >
                        <Mail className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEditCustomer(customer)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Link to={`/admin/customer/${customer.id}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  <div className="grid md:grid-cols-4 gap-3 text-sm">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <div>
                        <p className="text-muted-foreground text-xs">Contact</p>
                        <p className="text-foreground truncate">{customer.email}</p>
                        <p className="text-foreground">{customer.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <div>
                        <p className="text-muted-foreground text-xs">Joined</p>
                        <p className="text-foreground">{formatAustralianDate(customer.joinDate)}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <div>
                        <p className="text-muted-foreground text-xs">Events / Spent</p>
                        <p className="text-foreground">{customer.events} events / ${customer.totalSpent}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <div>
                        <p className="text-muted-foreground text-xs">Last Activity</p>
                        <p className="text-foreground">{formatAustralianDate(customer.lastActivity)}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs mb-2">Event History</p>
                    <div className="flex flex-wrap gap-2">
                      {customer.eventHistory.map((event) => (
                        <div key={event.id} className="flex items-center space-x-2">
                          <span className="px-2 py-1 bg-muted rounded text-xs">
                            {event.name}
                          </span>
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="h-6 px-2 text-xs"
                            onClick={() => handleViewEventDetails(event.id)}
                          >
                            View Details
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default CustomerManagement;
