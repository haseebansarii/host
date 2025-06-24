
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { CreditCard, ArrowLeft, Plus, Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const AdminPaymentPlans = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);

  const mockPlans = [
    {
      id: 1,
      name: "Tasmania 4-Payment Plan",
      event: "Tasmania Paranormal Getaway",
      totalAmount: 2400,
      installments: 4,
      frequency: "Monthly",
      firstPayment: 800,
      enrolledCustomers: 12,
      status: "Active"
    },
    {
      id: 2,
      name: "USA 3-Payment Plan", 
      event: "USA Paranormal Road Trip",
      totalAmount: 3200,
      installments: 3,
      frequency: "Monthly",
      firstPayment: 1000,
      enrolledCustomers: 8,
      status: "Active"
    }
  ];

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
                <h1 className="text-3xl font-bold text-foreground mb-2">Payment Plans</h1>
                <p className="text-muted-foreground">Create and manage payment plans for events and products</p>
              </div>
            </div>
            
            <Button onClick={() => setShowCreateForm(!showCreateForm)}>
              <Plus className="w-4 h-4 mr-2" />
              Create New Plan
            </Button>
          </div>

          {showCreateForm && (
            <Card className="mb-8 bg-card border-border">
              <CardHeader>
                <CardTitle>Create New Payment Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="plan-name">Plan Name</Label>
                    <Input id="plan-name" placeholder="Enter plan name" />
                  </div>
                  <div>
                    <Label htmlFor="event">Event/Product</Label>
                    <Input id="event" placeholder="Select event or product" />
                  </div>
                  <div>
                    <Label htmlFor="total-amount">Total Amount ($)</Label>
                    <Input id="total-amount" type="number" placeholder="0" />
                  </div>
                  <div>
                    <Label htmlFor="installments">Number of Installments</Label>
                    <Input id="installments" type="number" placeholder="3" />
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button>Save Plan</Button>
                  <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid gap-6">
            {mockPlans.map((plan) => (
              <Card key={plan.id} className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl text-foreground flex items-center">
                      <CreditCard className="w-5 h-5 mr-2" />
                      {plan.name}
                    </CardTitle>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        plan.status === 'Active' 
                          ? 'bg-green-500/20 text-green-500' 
                          : 'bg-muted/20 text-muted-foreground'
                      }`}>
                        {plan.status}
                      </span>
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Event</p>
                      <p className="text-foreground">{plan.event}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Amount</p>
                      <p className="text-foreground">${plan.totalAmount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Installments</p>
                      <p className="text-foreground">{plan.installments} x {plan.frequency}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {plan.enrolledCustomers} customers enrolled
                      </p>
                      <p className="text-sm text-muted-foreground">
                        First payment: ${plan.firstPayment}
                      </p>
                    </div>
                    <Button variant="outline">View Enrollments</Button>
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

export default AdminPaymentPlans;
