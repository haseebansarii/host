
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, ArrowLeft, Users, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const AdminBookings = () => {
  const mockBookings = [
    {
      id: 1,
      event: "Tasmania Paranormal Getaway",
      date: "12th February 2026",
      location: "Tasmania, Australia",
      totalBookings: 8,
      maxCapacity: 12,
      customers: [
        { name: "John Smith", email: "john@example.com", paid: 800, total: 2400 },
        { name: "Sarah Johnson", email: "sarah@example.com", paid: 800, total: 2400 },
        { name: "Mike Davis", email: "mike@example.com", paid: 1200, total: 2400 },
      ]
    },
    {
      id: 2,
      event: "USA Paranormal Road Trip",
      date: "6th November 2026",
      location: "Multiple USA Locations",
      totalBookings: 5,
      maxCapacity: 10,
      customers: [
        { name: "Emma Wilson", email: "emma@example.com", paid: 800, total: 3200 },
        { name: "James Brown", email: "james@example.com", paid: 1600, total: 3200 },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center mb-8 animate-fade-in-up">
            <Link to="/admin" className="mr-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Active Bookings</h1>
              <p className="text-muted-foreground">Manage current event bookings and customer enrollments</p>
            </div>
          </div>

          <div className="space-y-8">
            {mockBookings.map((booking) => (
              <Card key={booking.id} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground flex items-center justify-between">
                    <div className="flex items-center">
                      <Calendar className="w-6 h-6 mr-3" />
                      {booking.event}
                    </div>
                    <div className="text-sm text-muted-foreground flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {booking.date}
                    </div>
                  </CardTitle>
                  <div className="flex items-center justify-between">
                    <p className="text-muted-foreground">{booking.location}</p>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-muted-foreground">
                        <Users className="w-4 h-4 inline mr-1" />
                        {booking.totalBookings}/{booking.maxCapacity} spots filled
                      </span>
                      <div className="w-32 bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${(booking.totalBookings / booking.maxCapacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="text-lg font-semibold mb-4">Enrolled Customers</h3>
                  <div className="space-y-3">
                    {booking.customers.map((customer, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                        <div>
                          <p className="font-medium text-foreground">{customer.name}</p>
                          <p className="text-sm text-muted-foreground">{customer.email}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">
                            Paid: ${customer.paid} / ${customer.total}
                          </p>
                          <div className="w-24 bg-muted rounded-full h-1 mt-1">
                            <div 
                              className="bg-green-500 h-1 rounded-full" 
                              style={{ width: `${(customer.paid / customer.total) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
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

export default AdminBookings;
