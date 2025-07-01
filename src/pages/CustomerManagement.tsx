
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Search, Mail, ArrowLeft, Edit, Eye, Plus, Phone } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import CustomerEditDialog from "@/components/admin/CustomerEditDialog";

const CustomerManagement = () => {
  const { user, loading, isAdmin } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  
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

  // Mock data for demonstration with Australian date formatting
  const mockCustomers = [
    { 
      id: 1, 
      name: "John Smith", 
      email: "john@example.com", 
      events: 2, 
      totalSpent: 5600, 
      status: "Active",
      phone: "+61 2 9876 5432",
      joinDate: "15th January, 2025",
      lastActivity: "20th December, 2025",
      emergencyContact: {
        name: "Jane Smith",
        phone: "+61 2 9876 5433",
        relationship: "Spouse"
      },
      eventHistory: [
        { id: 1, name: "Tasmania Getaway", date: "2025-12-15", status: "Completed", amountPaid: 2800 },
        { id: 2, name: "USA Road Trip", date: "2025-12-20", status: "Upcoming", amountPaid: 2800 }
      ]
    },
    { 
      id: 2, 
      name: "Sarah Johnson", 
      email: "sarah@example.com", 
      events: 1, 
      totalSpent: 2400, 
      status: "Active",
      phone: "+61 3 8765 4321",
      joinDate: "22nd March, 2025",
      lastActivity: "18th December, 2025",
      emergencyContact: {
        name: "Mike Johnson",
        phone: "+61 3 8765 4322",
        relationship: "Brother"
      },
      eventHistory: [
        { id: 3, name: "Tasmania Getaway", date: "2025-12-14", status: "Completed", amountPaid: 2400 }
      ]
    },
    { 
      id: 3, 
      name: "Mike Wilson", 
      email: "mike@example.com", 
      events: 1, 
      totalSpent: 3200, 
      status: "Pending",
      phone: "+61 7 7654 3210",
      joinDate: "10th May, 2025",
      lastActivity: "15th December, 2025",
      emergencyContact: {
        name: "Lisa Wilson",
        phone: "+61 7 7654 3211",
        relationship: "Wife"
      },
      eventHistory: [
        { id: 4, name: "USA Road Trip", date: "2025-12-16", status: "Pending", amountPaid: 800 }
      ]
    },
  ];

  const sortedAndFilteredCustomers = mockCustomers
    .filter(customer =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case "name":
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case "joinDate":
          aValue = new Date(a.joinDate.split(' ').reverse().join('-'));
          bValue = new Date(b.joinDate.split(' ').reverse().join('-'));
          break;
        case "lastActivity":
          aValue = new Date(a.lastActivity.split(' ').reverse().join('-'));
          bValue = new Date(b.lastActivity.split(' ').reverse().join('-'));
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }
      
      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setShowEditDialog(true);
  };

  const handleEmailCustomer = (customer) => {
    const subject = "Message from Paranormal Tours Admin";
    const mailtoLink = `mailto:${customer.email}?subject=${encodeURIComponent(subject)}`;
    
    try {
      window.location.href = mailtoLink;
    } catch (error) {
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

  const handleViewProfile = (customerId) => {
    navigate(`/admin/customer/${customerId}`);
  };

  const handleEmailReceipt = (customer) => {
    const latestEvent = customer.eventHistory[0];
    const receiptData = {
      customerName: customer.name,
      email: customer.email,
      eventName: latestEvent?.name || "Event",
      roomType: "Private Room",
      amountPaid: latestEvent?.amountPaid || 0,
      outstandingAmount: customer.totalSpent - (latestEvent?.amountPaid || 0),
      bookingConfirmation: `PAR-2025-${String(customer.id).padStart(3, '0')}`
    };

    toast({
      title: "Email Receipt Sent",
      description: `Receipt sent to ${customer.email} for ${receiptData.eventName}`,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 animate-fade-in-up space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <Link to="/admin">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2 text-left">Customer Management</h1>
                <p className="text-muted-foreground text-left">Manage all customer accounts and details</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-2">
                <Select value={`${sortBy}-${sortOrder}`} onValueChange={(value) => {
                  const [field, order] = value.split('-');
                  setSortBy(field);
                  setSortOrder(order);
                }}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                    <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                    <SelectItem value="joinDate-desc">Join Date (Newest)</SelectItem>
                    <SelectItem value="joinDate-asc">Join Date (Oldest)</SelectItem>
                    <SelectItem value="lastActivity-desc">Last Activity (Recent)</SelectItem>
                    <SelectItem value="lastActivity-asc">Last Activity (Oldest)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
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

          <div className="grid gap-3">
            {sortedAndFilteredCustomers.map((customer) => (
              <Card key={customer.id} className="bg-card border-border hover:bg-muted/30 transition-colors">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-foreground flex items-center text-left">
                      <Users className="w-4 h-4 mr-2" />
                      {customer.name}
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        customer.status === 'Active' 
                          ? 'bg-green-500/20 text-green-500' 
                          : 'bg-[#403514] text-[#E7B008]'
                      }`}>
                        {customer.status}
                      </span>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEmailReceipt(customer)}
                      >
                        Email Receipt
                      </Button>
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
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleViewProfile(customer.id)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 space-y-2">
                  <div className="grid md:grid-cols-3 gap-3 text-sm text-left">
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Contact Information</p>
                      <div className="space-y-1">
                        <div className="flex items-center">
                          <Mail className="w-3 h-3 mr-2 text-muted-foreground" />
                          <p className="text-foreground text-xs truncate">{customer.email}</p>
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-3 h-3 mr-2 text-muted-foreground" />
                          <p className="text-foreground text-xs">{customer.phone}</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Account Details</p>
                      <div className="space-y-1">
                        <p className="text-foreground text-xs">Joined: {customer.joinDate}</p>
                        <p className="text-foreground text-xs">Last Activity: {customer.lastActivity}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs mb-1">Emergency Contact</p>
                      <div className="space-y-1">
                        <p className="text-foreground text-xs">{customer.emergencyContact.name}</p>
                        <div className="flex items-center">
                          <Phone className="w-3 h-3 mr-2 text-muted-foreground" />
                          <p className="text-foreground text-xs">{customer.emergencyContact.phone}</p>
                        </div>
                        <p className="text-muted-foreground text-xs">({customer.emergencyContact.relationship})</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-left">
                    <p className="text-muted-foreground text-xs mb-1">Recent Events</p>
                    <div className="flex flex-wrap gap-1">
                      {customer.eventHistory.slice(0, 2).map((event) => (
                        <span key={event.id} className="px-2 py-1 bg-muted rounded text-xs">
                          {event.name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t">
                    <div className="text-left">
                      <p className="text-xs text-muted-foreground">Events: {customer.events} | Spent: ${customer.totalSpent}</p>
                    </div>
                    <Button 
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewProfile(customer.id)}
                    >
                      View Profile
                    </Button>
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
