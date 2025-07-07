
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search, User, Calendar, CreditCard, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { formatAustralianDate } from "@/utils/dateFormat";

interface PaymentPlan {
  id: string;
  guestName: string;
  eventName: string;
  totalAmount: number;
  amountPaid: number;
  amountRemaining: number;
  nextPaymentDue: string;
  paymentMethod: 'one-off' | 'recurring';
  status: 'active' | 'completed' | 'overdue';
}

const AdminPaymentPlans = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Mock payment plan data - TODO: Replace with real Supabase data
  const mockPaymentPlans: PaymentPlan[] = [
    {
      id: "1",
      guestName: "John Smith",
      eventName: "Tasmania Paranormal Getaway",
      totalAmount: 2400,
      amountPaid: 800,
      amountRemaining: 1600,
      nextPaymentDue: "2025-01-15",
      paymentMethod: "recurring",
      status: "active"
    },
    {
      id: "2",
      guestName: "Sarah Johnson",
      eventName: "USA Paranormal Road Trip",
      totalAmount: 3200,
      amountPaid: 1200,
      amountRemaining: 2000,
      nextPaymentDue: "2025-01-20",
      paymentMethod: "recurring",
      status: "active"
    },
    {
      id: "3",
      guestName: "Mike Wilson",
      eventName: "Tasmania Paranormal Getaway",
      totalAmount: 2400,
      amountPaid: 2400,
      amountRemaining: 0,
      nextPaymentDue: "",
      paymentMethod: "one-off",
      status: "completed"
    }
  ];

  const filteredPaymentPlans = mockPaymentPlans.filter(plan =>
    plan.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    plan.eventName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-[#403514] text-[#E7B008]';
      case 'completed':
        return 'bg-green-500/20 text-green-500';
      case 'overdue':
        return 'bg-red-500/20 text-red-500';
      default:
        return 'bg-gray-500/20 text-gray-500';
    }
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
                <p className="text-muted-foreground">Track guest payment plans and follow-ups</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button 
                className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008] mr-4"
                onClick={() => {
                  // Navigate to create payment plan
                  console.log("Create payment plan clicked");
                }}
              >
                <Users className="w-4 h-4 mr-2" />
                Create Payment Plan
              </Button>
              <Input 
                placeholder="Search guests or events..." 
                className="w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button size="sm" variant="outline">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {filteredPaymentPlans.length === 0 ? (
            <Card className="bg-card border-border">
              <CardContent className="p-12 text-center">
                <CreditCard className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Payment Plans</h3>
                <p className="text-muted-foreground mb-4">
                  {searchTerm ? 'No payment plans match your search criteria.' : 'Payment plans will appear here when guests set up installment payments.'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              <div className="grid gap-4">
                {filteredPaymentPlans.map((plan) => (
                  <Card key={plan.id} className="bg-card border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <User className="w-8 h-8 text-white" />
                          <div>
                            <h3 className="text-lg font-semibold text-foreground">{plan.guestName}</h3>
                            <p className="text-muted-foreground">{plan.eventName}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(plan.status)}`}>
                            {plan.status.charAt(0).toUpperCase() + plan.status.slice(1)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-6 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Total Event Cost</p>
                          <p className="font-semibold text-foreground">{formatCurrency(plan.totalAmount)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Amount Paid</p>
                          <p className="font-semibold text-green-500">{formatCurrency(plan.amountPaid)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Total Event Cost</p>
                          <p className="font-semibold text-foreground">{formatCurrency(plan.totalAmount)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Amount Remaining</p>
                          <p className="font-semibold" style={{ color: '#BA1F1F' }}>
                            {plan.amountRemaining > 0 ? formatCurrency(plan.amountRemaining) : 'Paid in Full'}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Next Payment Due</p>
                          <p className="font-semibold text-foreground flex items-center">
                            {plan.nextPaymentDue ? (
                              <>
                                <Calendar className="w-4 h-4 mr-1" />
                                {formatAustralianDate(plan.nextPaymentDue)}
                              </>
                            ) : (
                              'N/A'
                            )}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Payment Method</p>
                          <p className="font-semibold text-foreground capitalize flex items-center">
                            <CreditCard className="w-4 h-4 mr-1" />
                            {plan.paymentMethod === 'recurring' ? 'Auto Recurring' : 'One-off'}
                          </p>
                        </div>
                        <div className="flex items-end">
                          <Link to={`/admin/manage-plan/${plan.id}`}>
                            <Button size="sm" variant="outline" className="w-full">
                              Manage Plan
                            </Button>
                          </Link>
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="mt-4 space-y-2">
                        <div className="w-full bg-[hsl(var(--progress-remaining))] rounded-full h-3">
                          <div 
                            className="bg-[hsl(var(--progress-paid))] h-3 rounded-full transition-all duration-300" 
                            style={{ width: `${(plan.amountPaid / plan.totalAmount) * 100}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span className="text-green-500">Paid: {formatCurrency(plan.amountPaid)}</span>
                          <span className="text-red-500">Remaining: {formatCurrency(plan.amountRemaining)}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminPaymentPlans;
