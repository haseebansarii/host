import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, User, CreditCard, Calendar, Save } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const AdminCreatePaymentPlan = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [planData, setPlanData] = useState({
    guestName: "",
    email: "",
    eventName: "",
    totalAmount: 0,
    amountPaid: 0,
    nextPaymentDue: "",
    paymentMethod: "recurring",
    status: "active",
    notes: ""
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
  };

  const handleSave = () => {
    // Validation
    if (!planData.guestName || !planData.email || !planData.eventName || planData.totalAmount <= 0) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    // TODO: Save to database
    console.log("Creating payment plan:", planData);
    
    toast({
      title: "Payment Plan Created",
      description: `Payment plan for ${planData.guestName} has been created successfully`,
    });
    
    // Navigate back to payment plans list
    navigate("/admin/payment-plans");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div className="flex items-center">
              <Link to="/admin/payment-plans" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Create Payment Plan</h1>
                <p className="text-muted-foreground">Set up a new payment plan for a guest</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button 
                onClick={handleSave}
                className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
              >
                <Save className="w-4 h-4 mr-2" />
                Create Plan
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            {/* Customer Info Card */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Guest Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="guestName">Guest Name *</Label>
                    <Input
                      id="guestName"
                      value={planData.guestName}
                      onChange={(e) => setPlanData({...planData, guestName: e.target.value})}
                      placeholder="Enter guest's full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={planData.email}
                      onChange={(e) => setPlanData({...planData, email: e.target.value})}
                      placeholder="Enter guest's email"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="eventName">Event Name *</Label>
                  <Input
                    id="eventName"
                    value={planData.eventName}
                    onChange={(e) => setPlanData({...planData, eventName: e.target.value})}
                    placeholder="Enter event name"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Payment Overview Card */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Payment Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="totalAmount">Total Amount *</Label>
                    <Input
                      id="totalAmount"
                      type="number"
                      value={planData.totalAmount}
                      onChange={(e) => setPlanData({...planData, totalAmount: Number(e.target.value)})}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="amountPaid">Initial Payment (Optional)</Label>
                    <Input
                      id="amountPaid"
                      type="number"
                      value={planData.amountPaid}
                      onChange={(e) => setPlanData({...planData, amountPaid: Number(e.target.value)})}
                      placeholder="0"
                    />
                  </div>
                </div>
                
                {planData.totalAmount > 0 && (
                  <div>
                    <Label>Amount Remaining</Label>
                    <div className="text-2xl font-bold text-[#BA1F1F]">
                      {formatCurrency(planData.totalAmount - planData.amountPaid)}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment Schedule Card */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Payment Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nextPaymentDue">Next Payment Due</Label>
                    <Input
                      id="nextPaymentDue"
                      type="date"
                      value={planData.nextPaymentDue}
                      onChange={(e) => setPlanData({...planData, nextPaymentDue: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="paymentMethod">Payment Method</Label>
                    <select 
                      className="w-full p-2 border border-border rounded-md bg-background"
                      value={planData.paymentMethod}
                      onChange={(e) => setPlanData({...planData, paymentMethod: e.target.value})}
                    >
                      <option value="recurring">Auto Recurring</option>
                      <option value="one-off">One-off</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="status">Status</Label>
                  <select 
                    className="w-full p-2 border border-border rounded-md bg-background"
                    value={planData.status}
                    onChange={(e) => setPlanData({...planData, status: e.target.value})}
                  >
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="overdue">Overdue</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <textarea
                    id="notes"
                    className="w-full p-2 border border-border rounded-md bg-background min-h-[100px]"
                    value={planData.notes}
                    onChange={(e) => setPlanData({...planData, notes: e.target.value})}
                    placeholder="Add notes about this payment plan..."
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminCreatePaymentPlan;