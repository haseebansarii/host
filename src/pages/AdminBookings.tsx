
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft, Search, Calendar, MapPin, Users, DollarSign, Mail } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { format } from "date-fns";

const AdminBookings = () => {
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

  const mockBookings = [
    {
      id: 1,
      customer: "John Smith",
      email: "john@example.com",
      event: "Tasmania Paranormal Getaway",
      startDate: "2026-02-12",
      endDate: "2026-02-16",
      status: "Confirmed",
      totalAmount: 2400,
      amountPaid: 2400,
      amountRemaining: 0,
      paymentStatus: "Paid"
    },
    {
      id: 2,
      customer: "Sarah Johnson",
      email: "sarah@example.com",
      event: "USA Paranormal Road Trip",
      startDate: "2026-11-06",
      endDate: "2026-11-13",
      status: "Confirmed",
      totalAmount: 3200,
      amountPaid: 800,
      amountRemaining: 2400,
      paymentStatus: "Partial"
    },
    {
      id: 3,
      customer: "Mike Wilson",
      email: "mike@example.com",
      event: "Tasmania Paranormal Getaway",
      startDate: "2026-02-12",
      endDate: "2026-02-16",
      status: "Confirmed",
      totalAmount: 2400,
      amountPaid: 0,
      amountRemaining: 2400,
      paymentStatus: "Pending"
    }
  ];

  const filteredBookings = mockBookings.filter(booking =>
    booking.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.event.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div className="flex items-center">
              <Link to="/admin" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Active Bookings</h1>
                <p className="text-muted-foreground">Manage customer bookings and reservations</p>
              </div>
            </div>
            
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-card border-border animate-slide-in">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Bookings</p>
                    <p className="text-2xl font-bold text-foreground">42</p>
                  </div>
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Payments Received</p>
                    <p className="text-2xl font-bold text-foreground">$86,400</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-[#E7B008]" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-400">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Payments Owing</p>
                    <p className="text-2xl font-bold text-foreground">$12,000</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-red-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-600">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Expected</p>
                    <p className="text-2xl font-bold text-foreground">$98,400</p>
                  </div>
                  <DollarSign className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bookings List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-foreground flex items-center">
                <Calendar className="w-6 h-6 mr-2" />
                Bookings
              </h2>
              <div className="flex items-center space-x-2">
                <Input 
                  placeholder="Search bookings..." 
                  className="w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Button size="sm" variant="outline">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="space-y-3">
              {filteredBookings.map((booking) => (
                <Card key={booking.id} className="bg-card border-2 border-border hover:border-primary/30 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                          <Users className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">{booking.customer}</h3>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span className="flex items-center">
                              <Mail className="w-4 h-4 mr-1" />
                              {booking.email}
                            </span>
                            <span className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              +61 400-015-123
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          booking.paymentStatus === 'Paid' 
                            ? 'bg-green-500/20 text-green-500 border border-green-500/30' 
                            : booking.paymentStatus === 'Partial'
                            ? 'bg-[#403514] text-[#E7B008] border border-[#403514]/30'
                            : 'bg-[#371E1E] text-[#BA1F1F] border border-[#371E1E]/30'
                        }`}>
                          {booking.paymentStatus === 'Paid' && <span className="mr-1">✓</span>}
                          {booking.paymentStatus}
                        </span>
                      </div>
                    </div>
                    
                    {/* Payment Information */}
                    <div className="grid md:grid-cols-3 gap-4 text-sm mb-4 pb-4 border-b border-border">
                      <div>
                        <p className="text-muted-foreground font-medium">Total Event Cost</p>
                        <p className="text-foreground font-semibold">${booking.totalAmount}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground font-medium">Amount Paid</p>
                        <p className="text-green-500 font-semibold">${booking.amountPaid}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground font-medium">Amount Remaining</p>
                        <p className="text-red-500 font-semibold">${booking.amountRemaining}</p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground font-medium">Event</p>
                        <p className="text-foreground">{booking.event}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground font-medium">Start Date</p>
                        <p className="text-foreground">{format(new Date(booking.startDate), "MMM dd, yyyy")}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground font-medium">End Date</p>
                        <p className="text-foreground">{format(new Date(booking.endDate), "MMM dd, yyyy")}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground font-medium">Booking Status</p>
                        <p className="text-foreground font-semibold">{booking.paymentStatus}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminBookings;
