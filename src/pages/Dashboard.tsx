
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Calendar, Users, CheckCircle, Heart, ChevronRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
import { BookingCard } from "@/components/dashboard/BookingCard";

const Dashboard = () => {
  const { profile } = useAuth();
  
  // For now, no bookings - user will book their first events
  const mockBookings: any[] = [];

  const firstName = profile?.full_name?.split(' ')[0] || 'User';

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
                      <p className="text-2xl font-bold text-foreground">{mockBookings.length}</p>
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
                        <p className="text-muted-foreground text-sm">All Events Community</p>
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
                        <p className="text-muted-foreground text-sm">Favourites</p>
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
              
              {mockBookings.length > 0 ? (
                mockBookings.map((booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    formatCurrency={formatCurrency}
                  />
                ))
              ) : (
                <Card className="bg-card border-border p-8 text-center">
                  <CardContent>
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">No bookings yet</h3>
                    <p className="text-muted-foreground mb-4">
                      You haven't booked any paranormal adventures yet. Start exploring our events!
                    </p>
                    <Button asChild className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]">
                      <Link to="/events" state={{ from: '/dashboard' }}>
                        Browse Events
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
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
