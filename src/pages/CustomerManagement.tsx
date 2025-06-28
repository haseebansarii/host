import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Search, Mail, ArrowLeft, Edit, Eye, Plus, Copy } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const CustomerManagement = () => {
  const { user, loading, isAdmin } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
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
      phone: "+1 555-0123",
      joinDate: "15 January, 2025",
      lastActivity: "20 December, 2025",
      eventHistory: ["Tasmania Getaway", "USA Road Trip"]
    },
    { 
      id: 2, 
      name: "Sarah Johnson", 
      email: "sarah@example.com", 
      events: 1, 
      totalSpent: 2400, 
      status: "Active",
      phone: "+1 555-0456",
      joinDate: "22 March, 2025",
      lastActivity: "18 December, 2025",
      eventHistory: ["Tasmania Getaway"]
    },
    { 
      id: 3, 
      name: "Mike Wilson", 
      email: "mike@example.com", 
      events: 1, 
      totalSpent: 3200, 
      status: "Pending",
      phone: "+1 555-0789",
      joinDate: "10 May, 2025",
      lastActivity: "15 December, 2025",
      eventHistory: ["USA Road Trip"]
    },
  ];

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied!",
        description: "Email address copied to clipboard",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy email address",
        variant: "destructive",
      });
    }
  };

  const handleEmailCustomer = (email: string) => {
    window.location.href = `mailto:${email}`;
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

          <div className="grid gap-3">
            {filteredCustomers.map((customer) => (
              <Card key={customer.id} className="bg-card border-border hover:bg-muted/30 transition-colors">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-foreground flex items-center">
                      <Users className="w-5 h-5 mr-2" />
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
                        onClick={() => handleEmailCustomer(customer.email)}
                      >
                        <Mail className="w-4 h-4 mr-2" />
                        Email
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Link to={`/admin/customer/${customer.id}`}>
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 py-3">
                  <div className="grid md:grid-cols-2 gap-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Contact Information</p>
                      <div className="flex items-center space-x-2">
                        <p className="text-foreground">{customer.email}</p>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="h-6 w-6 p-0"
                          onClick={() => copyToClipboard(customer.email)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                      <p className="text-foreground">{customer.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Account Details</p>
                      <p className="text-foreground">Joined: {customer.joinDate}</p>
                      <p className="text-foreground">Last Activity: {customer.lastActivity}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Event History</p>
                    <div className="flex flex-wrap gap-2">
                      {customer.eventHistory.map((event, index) => (
                        <span key={index} className="px-3 py-1 bg-muted rounded-full text-sm">
                          {event}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Events: {customer.events}</p>
                      <p className="text-sm text-muted-foreground">Total Spent: ${customer.totalSpent}</p>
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
