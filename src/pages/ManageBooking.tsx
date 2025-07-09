
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";
import { Calendar, MapPin, Clock, ArrowLeft, Users, CreditCard, Edit, Save } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ManageBooking = () => {
  const { profile } = useAuth();
  const isMobile = useIsMobile();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [editedDetails, setEditedDetails] = useState({
    firstName: "Customer",
    lastName: "Name", 
    email: "customer@example.com",
    phone: "+61 400 123 456"
  });

  // Mock booking data - in real app, this would fetch from database
  const bookingDetails = {
    id: "INV-2024-001",
    eventTitle: "Tasmania Paranormal Getaway",
    dates: "12 February, 2026",
    location: "Tasmania, Australia",
    totalPrice: 2400,
    amountPaid: 800,
    status: "Confirmed",
    paymentStatus: "partial",
    nextPaymentDue: "15 January, 2026",
    guestDetails: {
      name: `${editedDetails.firstName} ${editedDetails.lastName}`,
      email: editedDetails.email,
      phone: editedDetails.phone
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
  };

  const handleSaveChanges = () => {
    // In real app, this would update the database
    setIsEditing(false);
    toast({
      title: "Details Updated",
      description: "Your booking details have been successfully updated.",
    });
  };

  const handleCancelEdit = () => {
    // Reset to original values
    setEditedDetails({
      firstName: "Customer",
      lastName: "Name",
      email: "customer@example.com", 
      phone: "+61 400 123 456"
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {!isMobile && <VerticalSidebar />}
      <div className={`${!isMobile ? 'md:ml-16' : ''} flex flex-col flex-1`}>
        <Navigation />
        
        <div className="flex-1 px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-8">
              <Link to="/dashboard">
                <Button variant="ghost" size="sm" className="mr-4">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Manage Booking</h1>
                <p className="text-muted-foreground">View and manage your event booking details</p>
              </div>
            </div>

            <div className="grid gap-8">
              {/* Booking Overview */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-2xl text-foreground mb-4">{bookingDetails.eventTitle}</CardTitle>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground">
                        <div className="flex items-center">
                          <Calendar className="w-5 h-5 mr-2" />
                          <span>{bookingDetails.dates}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-5 h-5 mr-2" />
                          <span>{bookingDetails.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-5 h-5 mr-2" />
                          <span>Status: {bookingDetails.status}</span>
                        </div>
                        <div className="flex items-center">
                          <CreditCard className="w-5 h-5 mr-2" />
                          <span>Invoice: {bookingDetails.id}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-[#183A2F] text-[#12B974] border-[#183A2F]">
                        {bookingDetails.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Guest Information */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-foreground">Guest Information</CardTitle>
                    {!isEditing && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setIsEditing(true)}
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Details
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!isEditing ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-muted-foreground text-sm">First Name</span>
                        <p className="font-semibold text-foreground">{editedDetails.firstName}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground text-sm">Last Name</span>
                        <p className="font-semibold text-foreground">{editedDetails.lastName}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground text-sm">Email</span>
                        <p className="font-semibold text-foreground">{editedDetails.email}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground text-sm">Phone</span>
                        <p className="font-semibold text-foreground">{editedDetails.phone}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name</Label>
                          <Input 
                            id="firstName"
                            value={editedDetails.firstName}
                            onChange={(e) => setEditedDetails({...editedDetails, firstName: e.target.value})}
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input 
                            id="lastName"
                            value={editedDetails.lastName}
                            onChange={(e) => setEditedDetails({...editedDetails, lastName: e.target.value})}
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input 
                            id="email"
                            type="email"
                            value={editedDetails.email}
                            onChange={(e) => setEditedDetails({...editedDetails, email: e.target.value})}
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone</Label>
                          <Input 
                            id="phone"
                            value={editedDetails.phone}
                            onChange={(e) => setEditedDetails({...editedDetails, phone: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 pt-4">
                        <Button 
                          onClick={handleSaveChanges}
                          className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
                        >
                          <Save className="w-4 h-4 mr-2" />
                          Save Changes
                        </Button>
                        <Button variant="outline" onClick={handleCancelEdit}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  <div className="pt-4 border-t">
                    <div>
                      <span className="text-muted-foreground text-sm">Invoice Number</span>
                      <p className="font-semibold text-foreground">{bookingDetails.id}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Summary */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Payment Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <span className="text-muted-foreground text-sm">Total Price</span>
                      <p className="font-semibold text-foreground text-lg">{formatCurrency(bookingDetails.totalPrice)}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground text-sm">Amount Paid</span>
                      <p className="font-semibold text-lg text-green-500">{formatCurrency(bookingDetails.amountPaid)}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground text-sm">Remaining Balance</span>
                      <p className="font-semibold text-lg text-[#BA1F1F]">{formatCurrency(bookingDetails.totalPrice - bookingDetails.amountPaid)}</p>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Payment Progress</span>
                      <span>{Math.round((bookingDetails.amountPaid / bookingDetails.totalPrice) * 100)}%</span>
                    </div>
                    <div className="w-full bg-[hsl(var(--progress-remaining))] rounded-full h-2">
                      <div 
                        className="bg-[hsl(var(--progress-paid))] h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${(bookingDetails.amountPaid / bookingDetails.totalPrice) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link to="/manage-payment-plan">
                      <Button variant="outline" className="w-full h-auto p-4 flex flex-col items-start space-y-2 text-left">
                        <div className="flex items-center space-x-2 w-full">
                          <CreditCard className="w-4 h-4 text-primary" />
                          <span className="font-medium">Manage Payment Plan</span>
                        </div>
                        <span className="text-xs text-muted-foreground">View payment schedule & make payments</span>
                      </Button>
                    </Link>
                    
                    <Link to="/extra-payment">
                      <Button variant="outline" className="w-full h-auto p-4 flex flex-col items-start space-y-2 text-left">
                        <div className="flex items-center space-x-2 w-full">
                          <CreditCard className="w-4 h-4 text-yellow-500" />
                          <span className="font-medium">Make Extra Payment</span>
                        </div>
                        <span className="text-xs text-muted-foreground">Pay additional amounts</span>
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default ManageBooking;
