
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, CreditCard, MapPin, Clock, Users, CheckCircle, Heart, MessageCircle, ChevronRight, Eye } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
import { useState } from "react";

const Dashboard = () => {
  const { profile } = useAuth();
  
  // State to track toggle for each booking
  const [bookingToggles, setBookingToggles] = useState<{[key: number]: boolean}>({});
  
  // Mock data for demonstration
  const mockBookings = [
    {
      id: 1,
      event: "Tasmania Paranormal Getaway",
      date: "12th February 2026",
      totalPrice: 2400,
      paid: 800,
      invoiceNumber: "INV-2024-001",
      installments: [
        { date: "Jan 2025", amount: 800, paid: true, paidDate: "15th Jan 2025" },
        { date: "Feb 2025", amount: 800, paid: false },
        { date: "Mar 2025", amount: 800, paid: false },
      ]
    },
    {
      id: 2,
      event: "USA Paranormal Road Trip",
      date: "6th November 2026",
      totalPrice: 3200,
      paid: 800,
      invoiceNumber: "INV-2024-002",
      installments: [
        { date: "Dec 2025", amount: 800, paid: true, paidDate: "10th Dec 2025" },
        { date: "Jan 2026", amount: 800, paid: false },
        { date: "Feb 2026", amount: 800, paid: false },
        { date: "Mar 2026", amount: 800, paid: false },
      ]
    }
  ];

  const firstName = profile?.full_name?.split(' ')[0] || 'User';

  const handleToggleChange = (bookingId: number, isPaymentPlan: boolean) => {
    setBookingToggles(prev => ({
      ...prev,
      [bookingId]: isPaymentPlan
    }));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 animate-fade-in-up">
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back, {firstName}!</h1>
            <p className="text-muted-foreground">Manage your paranormal adventures and payment plans</p>
          </div>

          {/* Statistics Cards - Reordered */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="bg-card border-border animate-slide-in cursor-pointer hover:bg-muted/30 transition-colors group">
              <Link to="/events" state={{ from: '/dashboard' }} className="block">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">All Events</p>
                      <p className="text-2xl font-bold text-foreground">10</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-8 h-8 text-primary" />
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Booked Events</p>
                    <p className="text-2xl font-bold text-foreground">2</p>
                  </div>
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-400 cursor-pointer hover:bg-muted/30 transition-colors group">
              <Link to="/favorites" className="block">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Favorites</p>
                      <p className="text-2xl font-bold text-foreground">3</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Heart className="w-8 h-8 text-primary" />
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-600 cursor-pointer hover:bg-muted/30 transition-colors group">
              <Link to="/completed-events" className="block">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Completed Events</p>
                      <p className="text-2xl font-bold text-foreground">0</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-8 h-8 text-primary" />
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>
          </div>

          <div className="grid lg:grid-cols-1 gap-8">
            {/* Your Bookings - Full Width */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-foreground flex items-center">
                <Calendar className="w-6 h-6 mr-2" />
                Your Bookings
              </h2>
              
              {mockBookings.map((booking) => {
                const isPaymentPlan = bookingToggles[booking.id] || false;
                
                return (
                  <Card key={booking.id} className="bg-card border-border animate-slide-in">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-4">
                        <CardTitle className="text-xl text-foreground">{booking.event}</CardTitle>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-1" />
                          {booking.date}
                        </div>
                      </div>
                      
                      {/* Toggle Switch */}
                      <div className="flex items-center space-x-4 bg-muted/20 p-3 rounded-lg">
                        <span className={`text-sm font-medium transition-colors ${!isPaymentPlan ? 'text-foreground' : 'text-muted-foreground'}`}>
                          Event Details
                        </span>
                        <Switch
                          checked={isPaymentPlan}
                          onCheckedChange={(checked) => handleToggleChange(booking.id, checked)}
                          className="data-[state=checked]:bg-primary"
                        />
                        <span className={`text-sm font-medium transition-colors ${isPaymentPlan ? 'text-foreground' : 'text-muted-foreground'}`}>
                          Payment Plan
                        </span>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      {!isPaymentPlan ? (
                        // Event Details View
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <span className="text-muted-foreground text-sm">Total Price</span>
                              <p className="font-semibold text-foreground text-lg">{formatCurrency(booking.totalPrice)}</p>
                            </div>
                            <div className="space-y-2">
                              <span className="text-muted-foreground text-sm">Amount Paid</span>
                              <p className="font-semibold text-green-500 text-lg">{formatCurrency(booking.paid)}</p>
                            </div>
                            <div className="space-y-2">
                              <span className="text-muted-foreground text-sm">Remaining Balance</span>
                              <p className="font-semibold text-yellow-500 text-lg">{formatCurrency(booking.totalPrice - booking.paid)}</p>
                            </div>
                          </div>
                          
                          <Progress value={(booking.paid / booking.totalPrice) * 100} className="w-full [&>div]:bg-green-500" />
                          
                          <div className="flex justify-center pt-4">
                            <Button variant="outline" className="flex items-center space-x-2">
                              <Eye className="w-4 h-4" />
                              <span>View Event Details</span>
                            </Button>
                          </div>
                        </div>
                      ) : (
                        // Payment Plan View
                        <div className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-muted-foreground">Invoice:</span>
                                <span className="font-semibold text-foreground">{booking.invoiceNumber}</span>
                              </div>
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-muted-foreground">Total Price:</span>
                                <span className="font-semibold text-foreground">{formatCurrency(booking.totalPrice)}</span>
                              </div>
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-muted-foreground">Total Paid:</span>
                                <span className="font-semibold text-green-500">{formatCurrency(booking.paid)}</span>
                              </div>
                              <div className="flex justify-between items-center mb-4">
                                <span className="text-muted-foreground">Remaining:</span>
                                <span className="font-semibold text-yellow-500">{formatCurrency(booking.totalPrice - booking.paid)}</span>
                              </div>
                            </div>
                            
                            <div>
                              <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                                <CreditCard className="w-5 h-5 mr-2" />
                                Payment Schedule
                              </h3>
                              <div className="space-y-2">
                                {booking.installments.map((installment, index) => (
                                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                                    <div className="flex items-center space-x-3">
                                      <div className={`w-3 h-3 rounded-full ${installment.paid ? 'bg-green-500' : 'bg-muted'}`} />
                                      <div>
                                        <span className="text-sm font-medium text-foreground">{installment.date}</span>
                                        <div className="flex items-center text-xs text-muted-foreground">
                                          <Clock className="w-3 h-3 mr-1" />
                                          {installment.paid ? `Paid ${installment.paidDate}` : 'Pending'}
                                        </div>
                                      </div>
                                    </div>
                                    <span className={`font-semibold ${installment.paid ? 'text-green-500' : 'text-foreground'}`}>
                                      {formatCurrency(installment.amount)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex justify-center pt-4">
                            <Button 
                              className="bg-primary text-primary-foreground hover:bg-primary/90"
                              disabled={false}
                            >
                              Make an Extra Payment
                            </Button>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
