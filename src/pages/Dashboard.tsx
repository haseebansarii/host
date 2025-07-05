
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Calendar, Users, CheckCircle, Heart, ChevronRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
import { useState } from "react";
import { BookingCard } from "@/components/dashboard/BookingCard";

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
      <DashboardSidebar />
      <div className="lg:pl-72">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8 animate-fade-in-up">
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back, {firstName}!</h1>
              <p className="text-muted-foreground">Manage your paranormal adventures and payment plans</p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <Card className="bg-card border-border animate-slide-in">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">Booked Events</p>
                      <p className="text-2xl font-bold text-foreground">2</p>
                    </div>
                    <div className="relative">
                      <Calendar className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-card border-border animate-slide-in animate-delay-200 cursor-pointer hover:bg-muted/30 transition-colors group">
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
              
              <Card className="bg-card border-border animate-slide-in animate-delay-400 cursor-pointer hover:bg-muted/30 transition-colors group">
                <Link to="/customer-favorites" className="block">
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
              
              {mockBookings.map((booking) => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  isPaymentPlan={bookingToggles[booking.id] || false}
                  onToggleChange={(isPaymentPlan) => handleToggleChange(booking.id, isPaymentPlan)}
                  formatCurrency={formatCurrency}
                />
              ))}
            </div>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
