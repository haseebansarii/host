import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";
import { Calendar, ArrowLeft, CreditCard, CheckCircle, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useIsMobile } from "@/hooks/use-mobile";

const ManagePaymentPlan = () => {
  const { profile } = useAuth();
  const isMobile = useIsMobile();

  // Mock payment plan data
  const paymentPlan = {
    eventTitle: "Tasmania Paranormal Getaway",
    totalAmount: 2400,
    amountPaid: 800,
    nextPaymentDue: "15 January, 2026",
    invoiceNumber: "INV-2024-001",
    installments: [
      { date: "January 2025", amount: 800, paid: true, paidDate: "15th Jan 2025", dueDate: "15 Jan 2025" },
      { date: "February 2025", amount: 800, paid: false, dueDate: "15 Feb 2025" },
      { date: "March 2025", amount: 800, paid: false, dueDate: "15 Mar 2025" },
    ]
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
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
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Manage Payment Plan</h1>
                <p className="text-muted-foreground">View payment schedule and make payments</p>
              </div>
            </div>

            <div className="grid gap-8">
              {/* Payment Overview */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground mb-4">{paymentPlan.eventTitle}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <span className="text-muted-foreground text-sm">Total Amount</span>
                      <p className="font-semibold text-foreground text-lg">{formatCurrency(paymentPlan.totalAmount)}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground text-sm">Amount Paid</span>
                      <p className="font-semibold text-lg text-green-500">{formatCurrency(paymentPlan.amountPaid)}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground text-sm">Remaining Balance</span>
                      <p className="font-semibold text-lg text-[#BA1F1F]">{formatCurrency(paymentPlan.totalAmount - paymentPlan.amountPaid)}</p>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Payment Progress</span>
                      <span>{Math.round((paymentPlan.amountPaid / paymentPlan.totalAmount) * 100)}%</span>
                    </div>
                    <div className="w-full bg-[hsl(var(--progress-remaining))] rounded-full h-3">
                      <div 
                        className="bg-[hsl(var(--progress-paid))] h-3 rounded-full transition-all duration-300" 
                        style={{ width: `${(paymentPlan.amountPaid / paymentPlan.totalAmount) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Next Payment Due</p>
                        <p className="font-semibold text-foreground">{paymentPlan.nextPaymentDue}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Invoice Number</p>
                        <p className="font-semibold text-foreground">{paymentPlan.invoiceNumber}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Schedule */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Payment Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {paymentPlan.installments.map((installment, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            installment.paid ? 'bg-green-500/20' : 'bg-muted'
                          }`}>
                            {installment.paid ? (
                              <CheckCircle className="w-5 h-5 text-green-500" />
                            ) : (
                              <Clock className="w-5 h-5 text-muted-foreground" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{installment.date}</p>
                            <p className="text-sm text-muted-foreground">
                              Due: {installment.dueDate}
                              {installment.paid && installment.paidDate && (
                                <span className="ml-2 text-green-500">• Paid: {installment.paidDate}</span>
                              )}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <span className="font-semibold text-foreground">{formatCurrency(installment.amount)}</span>
                          <Badge 
                            variant={installment.paid ? 'default' : 'secondary'}
                            className={installment.paid ? 'bg-green-800 text-green-400 hover:bg-green-800' : ''}
                          >
                            {installment.paid ? 'Paid' : 'Pending'}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Payment Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link to="/extra-payment">
                      <Button className="w-full bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]">
                        <CreditCard className="w-4 h-4 mr-2" />
                        Make Extra Payment
                      </Button>
                    </Link>
                    
                    <Link to="/manage-booking">
                      <Button variant="outline" className="w-full">
                        <Calendar className="w-4 h-4 mr-2" />
                        View Booking Details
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

export default ManagePaymentPlan;