
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft, User, Mail, Phone, Calendar, CreditCard } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const CustomerDetail = () => {
  const { id } = useParams();
  
  // Mock data - in real app this would be fetched based on the ID
  const mockCustomers = [
    { 
      id: 1, 
      name: "John Smith", 
      email: "john@example.com", 
      phone: "+1 555-0123",
      joinDate: "2024-01-15",
      totalSpent: 5600,
      status: "Active",
      bookings: [
        { event: "Tasmania Getaway", date: "Feb 2026", paid: 800, total: 2400, status: "Active" },
        { event: "USA Road Trip", date: "Nov 2026", paid: 800, total: 3200, status: "Active" }
      ]
    },
    { 
      id: 2, 
      name: "Sarah Johnson", 
      email: "sarah@example.com", 
      phone: "+1 555-0456",
      joinDate: "2024-03-22",
      totalSpent: 2400,
      status: "Active",
      bookings: [
        { event: "Tasmania Getaway", date: "Feb 2026", paid: 800, total: 2400, status: "Active" }
      ]
    },
    { 
      id: 3, 
      name: "Mike Wilson", 
      email: "mike@example.com", 
      phone: "+1 555-0789",
      joinDate: "2024-05-10",
      totalSpent: 3200,
      status: "Pending",
      bookings: [
        { event: "USA Road Trip", date: "Nov 2026", paid: 800, total: 3200, status: "Pending" }
      ]
    }
  ];

  const customer = mockCustomers.find(c => c.id === parseInt(id || '1')) || mockCustomers[0];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-8 animate-fade-in-up">
            <Link to="/admin" className="mr-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Customer Profile</h1>
              <p className="text-muted-foreground">Detailed customer information and booking history</p>
            </div>
          </div>

          <div className="grid gap-8">
            {/* Customer Info */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground flex items-center">
                  <User className="w-6 h-6 mr-2" />
                  {customer.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-muted-foreground" />
                    <span>{customer.email}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-muted-foreground" />
                    <span>{customer.phone}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-muted-foreground" />
                    <span>Joined: {customer.joinDate}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Status</p>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      customer.status === 'Active' 
                        ? 'bg-green-500/20 text-green-500' 
                        : 'bg-yellow/20 text-yellow'
                    }`}>
                      {customer.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Spent</p>
                    <p className="text-2xl font-bold text-foreground">${customer.totalSpent}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Booking History */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-xl text-foreground flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Booking History
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {customer.bookings.map((booking, index) => (
                  <div key={index} className="p-4 border border-border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-foreground">{booking.event}</h3>
                        <p className="text-sm text-muted-foreground">{booking.date}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        booking.status === 'Active' 
                          ? 'bg-green-500/20 text-green-500' 
                          : 'bg-yellow/20 text-yellow'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Payment Progress</span>
                        <span className="text-foreground">${booking.paid} / ${booking.total}</span>
                      </div>
                      <Progress value={(booking.paid / booking.total) * 100} className="w-full [&>div]:bg-green-500" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default CustomerDetail;
