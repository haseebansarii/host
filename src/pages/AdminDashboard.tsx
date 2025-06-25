
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, CreditCard, Calendar, Search, DollarSign, Store, CalendarDays, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const AdminDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Mock data for demonstration
  const mockCustomers = [
    { id: 1, name: "John Smith", email: "john@example.com", events: 2, totalSpent: 5600, status: "Active" },
    { id: 2, name: "Sarah Johnson", email: "sarah@example.com", events: 1, totalSpent: 2400, status: "Active" },
    { id: 3, name: "Mike Wilson", email: "mike@example.com", events: 1, totalSpent: 3200, status: "Pending" },
  ];

  const mockPayments = [
    { id: 1, customerId: 1, customer: "John Smith", event: "Tasmania Getaway", amount: 800, date: "2024-12-15", status: "Completed" },
    { id: 2, customerId: 2, customer: "Sarah Johnson", event: "Tasmania Getaway", amount: 800, date: "2024-12-14", status: "Completed" },
    { id: 3, customerId: 3, customer: "Mike Wilson", event: "USA Road Trip", amount: 800, date: "2024-12-13", status: "Pending" },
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
              <p className="text-muted-foreground">Manage customers, bookings, and payments</p>
            </div>
            
            {/* Search functionality */}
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

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-card border-border animate-slide-in cursor-pointer hover:bg-muted/30 transition-colors">
              <Link to="/admin/customers" className="block">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Total Customers</p>
                      <p className="text-2xl font-bold text-foreground">156</p>
                    </div>
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Link>
            </Card>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-200 cursor-pointer hover:bg-muted/30 transition-colors">
              <Link to="/admin/bookings" className="block">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Active Bookings</p>
                      <p className="text-2xl font-bold text-foreground">42</p>
                    </div>
                    <Calendar className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Link>
            </Card>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-400 cursor-pointer hover:bg-muted/30 transition-colors">
              <Link to="/admin/payment-plans" className="block">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Payment Plans</p>
                      <p className="text-2xl font-bold text-foreground">8</p>
                    </div>
                    <CreditCard className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Link>
            </Card>
          </div>

          {/* Management Sections */}
          <div className="space-y-8 mb-8">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Event & Store Management</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="bg-card border-border animate-slide-in cursor-pointer hover:bg-muted/30 transition-colors">
                  <Link to="/admin/events" className="block">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">Event Management</p>
                          <p className="text-lg font-bold text-foreground">Manage</p>
                        </div>
                        <CalendarDays className="w-8 h-8 text-primary" />
                      </div>
                    </CardContent>
                  </Link>
                </Card>

                <Card className="bg-card border-border animate-slide-in animate-delay-200 cursor-pointer hover:bg-muted/30 transition-colors">
                  <Link to="/admin/merchandise" className="block">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">Manage Merchandise</p>
                          <p className="text-lg font-bold text-foreground">Products</p>
                        </div>
                        <Package className="w-8 h-8 text-primary" />
                      </div>
                    </CardContent>
                  </Link>
                </Card>

                <Card className="bg-card border-border animate-slide-in animate-delay-400 cursor-pointer hover:bg-muted/30 transition-colors">
                  <Link to="/admin/store" className="block">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">Store Management</p>
                          <p className="text-lg font-bold text-foreground">Manage</p>
                        </div>
                        <Store className="w-8 h-8 text-primary" />
                      </div>
                    </CardContent>
                  </Link>
                </Card>

                <Card className="bg-card border-border animate-slide-in animate-delay-600">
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
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Customer Management */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-foreground flex items-center">
                <Users className="w-6 h-6 mr-2" />
                Customer Management
              </h2>
              
              <Card className="bg-card border-border animate-fade-in-up">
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

            {/* Payment Management */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-foreground flex items-center">
                <CreditCard className="w-6 h-6 mr-2" />
                Recent Payments
              </h2>
              
              <Card className="bg-card border-border animate-fade-in-up">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b border-border">
                        <tr>
                          <th className="text-left p-4 text-muted-foreground text-sm">Customer</th>
                          <th className="text-left p-4 text-muted-foreground text-sm">Event</th>
                          <th className="text-left p-4 text-muted-foreground text-sm">Amount</th>
                          <th className="text-left p-4 text-muted-foreground text-sm">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockPayments.map((payment) => (
                          <tr key={payment.id} className="border-b border-border hover:bg-muted/30">
                            <td className="p-4">
                              <Link 
                                to={`/admin/customer/${payment.customerId}`}
                                className="font-medium text-foreground hover:text-primary transition-colors cursor-pointer"
                              >
                                {payment.customer}
                              </Link>
                              <p className="text-sm text-muted-foreground">{payment.date}</p>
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
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminDashboard;
