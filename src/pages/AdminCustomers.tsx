
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Search, Mail, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const AdminCustomers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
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
      joinDate: "2024-01-15",
      lastActivity: "2024-12-20",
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
      joinDate: "2024-03-22",
      lastActivity: "2024-12-18",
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
      joinDate: "2024-05-10",
      lastActivity: "2024-12-15",
      eventHistory: ["USA Road Trip"]
    },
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
            <div className="flex items-center space-x-4">
              <Link to="/admin">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">All Customers</h1>
                <p className="text-muted-foreground">Manage customer accounts and details</p>
              </div>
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
          </div>

          <div className="grid gap-6">
            {filteredCustomers.map((customer) => (
              <Card key={customer.id} className="bg-card border-border">
                <CardHeader>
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
                      <Button size="sm" variant="outline">
                        <Mail className="w-4 h-4 mr-2" />
                        Email Receipt
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Contact Information</p>
                      <p className="text-foreground">{customer.email}</p>
                      <p className="text-foreground">{customer.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Account Details</p>
                      <p className="text-foreground">Joined: {customer.joinDate}</p>
                      <p className="text-foreground">Last Activity: {customer.lastActivity}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Event History</p>
                    <div className="flex flex-wrap gap-2">
                      {customer.eventHistory.map((event, index) => (
                        <span key={index} className="px-3 py-1 bg-muted rounded-full text-sm">
                          {event}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Events: {customer.events}</p>
                      <p className="text-sm text-muted-foreground">Total Spent: ${customer.totalSpent}</p>
                    </div>
                    <Link to={`/admin/customer/${customer.id}`}>
                      <Button variant="outline">View Profile</Button>
                    </Link>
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

export default AdminCustomers;
