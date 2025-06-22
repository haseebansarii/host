
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft, User, Mail, Phone, Calendar, CreditCard, MapPin } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const CustomerDetail = () => {
  const { id } = useParams();
  
  // Mock customer data
  const customer = {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    joinDate: "January 2024",
    memberStatus: "VIP Member",
    totalSpent: 5600,
    bookings: [
      {
        id: 1,
        event: "Tasmania Paranormal Getaway",
        date: "12th February 2026",
        status: "Confirmed",
        totalPrice: 2400,
        paid: 800
      },
      {
        id: 2,
        event: "USA Paranormal Road Trip",
        date: "6th November 2026",
        status: "Pending Payment",
        totalPrice: 3200,
        paid: 800
      }
    ],
    paymentHistory: [
      { id: 1, date: "2024-12-15", event: "Tasmania Getaway", amount: 800, status: "Completed" },
      { id: 2, date: "2024-12-01", event: "USA Road Trip", amount: 800, status: "Completed" },
    ]
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center mb-8">
            <Button variant="ghost" asChild className="mr-4">
              <Link to="/admin" className="flex items-center">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Admin Dashboard
              </Link>
            </Button>
            <h1 className="text-3xl font-bold text-foreground">Customer Details</h1>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Customer Info */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Customer Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{customer.name}</h3>
                    <Badge variant="secondary" className="mt-1">{customer.memberStatus}</Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-muted-foreground">
                      <Mail className="w-4 h-4 mr-2" />
                      <span className="text-sm">{customer.email}</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Phone className="w-4 h-4 mr-2" />
                      <span className="text-sm">{customer.phone}</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-sm">Joined {customer.joinDate}</span>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-border">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Total Spent</span>
                      <span className="font-semibold text-foreground">${customer.totalSpent}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Bookings and Payments */}
            <div className="lg:col-span-2 space-y-6">
              {/* Bookings */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    Event Bookings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {customer.bookings.map((booking) => (
                      <div key={booking.id} className="p-4 rounded-lg bg-muted/30 space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-foreground">{booking.event}</h4>
                          <Badge variant={booking.status === 'Confirmed' ? 'default' : 'secondary'}>
                            {booking.status}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{booking.date}</span>
                          <span>${booking.paid} / ${booking.totalPrice} paid</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Payment History */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="w-5 h-5 mr-2" />
                    Payment History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {customer.paymentHistory.map((payment) => (
                      <div key={payment.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                        <div>
                          <p className="font-medium text-foreground">{payment.event}</p>
                          <p className="text-sm text-muted-foreground">{payment.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">${payment.amount}</p>
                          <Badge variant="default" className="text-xs">
                            {payment.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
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

export default CustomerDetail;
