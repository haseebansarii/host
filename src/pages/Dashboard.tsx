
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, CreditCard, MapPin, Clock, Construction, Users, CheckCircle, Heart, MessageCircle } from "lucide-react";

const Dashboard = () => {
  // Mock data for demonstration
  const mockBookings = [
    {
      id: 1,
      event: "Tasmania Paranormal Getaway",
      date: "12th February 2026",
      totalPrice: 2400,
      paid: 800,
      installments: [
        { date: "Jan 2025", amount: 800, paid: true },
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
      installments: [
        { date: "Dec 2025", amount: 800, paid: true },
        { date: "Jan 2026", amount: 800, paid: false },
        { date: "Feb 2026", amount: 800, paid: false },
        { date: "Mar 2026", amount: 800, paid: false },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Under Construction Notice */}
          <div className="bg-yellow/20 border border-yellow/30 rounded-lg p-4 mb-8 text-center">
            <div className="flex items-center justify-center mb-2">
              <Construction className="w-5 h-5 text-yellow mr-2" />
              <span className="text-yellow font-medium">Dashboard Under Development</span>
            </div>
            <p className="text-yellow/80 text-sm">
              This is a preview of your customer dashboard. Full functionality coming soon!
            </p>
          </div>

          <div className="mb-8 animate-fade-in-up">
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back!</h1>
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
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Upcoming Events</p>
                    <p className="text-2xl font-bold text-foreground">2</p>
                  </div>
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-400">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Completed Events</p>
                    <p className="text-2xl font-bold text-foreground">0</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border animate-slide-in animate-delay-600">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Reactions Given</p>
                    <p className="text-2xl font-bold text-foreground">14</p>
                  </div>
                  <Heart className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Your Bookings */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-foreground flex items-center">
                <Calendar className="w-6 h-6 mr-2" />
                Your Bookings
              </h2>
              
              {mockBookings.map((booking) => (
                <Card key={booking.id} className="bg-card border-border animate-slide-in">
                  <CardHeader>
                    <CardTitle className="text-xl text-foreground flex items-center justify-between">
                      <span>{booking.event}</span>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-1" />
                        {booking.date}
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Total Price:</span>
                      <span className="font-semibold text-foreground">${booking.totalPrice}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Amount Paid:</span>
                      <span className="font-semibold text-green-500">${booking.paid}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Remaining:</span>
                      <span className="font-semibold text-yellow">${booking.totalPrice - booking.paid}</span>
                    </div>
                    <Progress value={(booking.paid / booking.totalPrice) * 100} className="w-full" />
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Payment Plans */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-foreground flex items-center">
                <CreditCard className="w-6 h-6 mr-2" />
                Payment Plans
              </h2>
              
              {mockBookings.map((booking) => (
                <Card key={`payment-${booking.id}`} className="bg-card border-border animate-slide-in animate-delay-200">
                  <CardHeader>
                    <CardTitle className="text-lg text-foreground">{booking.event}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {booking.installments.map((installment, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${installment.paid ? 'bg-green-500' : 'bg-muted'}`} />
                          <div>
                            <span className="text-sm font-medium text-foreground">{installment.date}</span>
                            <div className="flex items-center text-xs text-muted-foreground">
                              <Clock className="w-3 h-3 mr-1" />
                              {installment.paid ? 'Paid' : 'Pending'}
                            </div>
                          </div>
                        </div>
                        <span className={`font-semibold ${installment.paid ? 'text-green-500' : 'text-foreground'}`}>
                          ${installment.amount}
                        </span>
                      </div>
                    ))}
                    <Button 
                      className="w-full mt-4" 
                      variant={booking.installments.some(i => !i.paid) ? "default" : "outline"}
                      disabled
                    >
                      {booking.installments.some(i => !i.paid) ? 'Make Payment' : 'Fully Paid'}
                    </Button>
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

export default Dashboard;
