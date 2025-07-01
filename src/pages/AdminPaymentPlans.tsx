
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Search, Mail, Phone, Check, RotateCw, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { formatAustralianDate } from "@/utils/dateFormat";

interface PaymentPlan {
  id: string;
  guest_name: string;
  email: string;
  event_name: string;
  total_amount: number;
  amount_paid: number;
  amount_remaining: number;
  next_payment_due: string | null;
  payment_method: string;
  status: string;
}

const AdminPaymentPlans = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [eventFilter, setEventFilter] = useState("all");
  const [paymentPlans, setPaymentPlans] = useState<PaymentPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [uniqueEvents, setUniqueEvents] = useState<string[]>([]);

  useEffect(() => {
    fetchPaymentPlans();
  }, []);

  const fetchPaymentPlans = async () => {
    try {
      const { data, error } = await supabase
        .from('payment_plans')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPaymentPlans(data || []);

      // Extract unique event names for filter
      const events = [...new Set((data || []).map(plan => plan.event_name))];
      setUniqueEvents(events);
    } catch (error) {
      console.error('Error fetching payment plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPaymentPlans = paymentPlans.filter(plan => {
    const matchesSearch = plan.guest_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plan.event_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plan.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEvent = eventFilter === "all" || plan.event_name === eventFilter;
    return matchesSearch && matchesEvent;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-[#403514] text-[#E7B008]';
      case 'completed':
        return 'bg-green-500/20 text-green-500';
      case 'overdue':
        return 'bg-[#371E1E] text-[#BA1F1F]';
      default:
        return 'bg-gray-500/20 text-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <Check className="w-4 h-4" />;
      case 'active':
        return <RotateCw className="w-4 h-4" />;
      case 'overdue':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
  };

  const calculateProgressPercentage = (amountPaid: number, totalAmount: number) => {
    return totalAmount > 0 ? (amountPaid / totalAmount) * 100 : 0;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 animate-fade-in-up space-y-4 lg:space-y-0">
            <div className="flex items-center">
              <Link to="/admin" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2 text-left">Payment Plans</h1>
                <p className="text-muted-foreground text-left">Track guest payment plans and follow-ups</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
              <Select value={eventFilter} onValueChange={setEventFilter}>
                <SelectTrigger className="w-full sm:w-64">
                  <SelectValue placeholder="Filter by event" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Events</SelectItem>
                  {uniqueEvents.map((event) => (
                    <SelectItem key={event} value={event}>{event}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex items-center space-x-2">
                <Input 
                  placeholder="Search guests or events..." 
                  className="w-full sm:w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Button size="sm" variant="outline">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {filteredPaymentPlans.length === 0 ? (
            <Card className="bg-card border-border">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Payment Plans Found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchTerm || eventFilter !== "all" 
                    ? 'No payment plans match your search criteria.' 
                    : 'Payment plans will appear here when guests set up installment payments.'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              <div className="grid gap-4">
                {filteredPaymentPlans.map((plan) => (
                  <Card key={plan.id} className="bg-card border-border">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-6">
                        {/* Guest details - top left */}
                        <div className="space-y-3 text-left">
                          <h3 className="text-lg font-semibold text-foreground">{plan.guest_name}</h3>
                          <div className="space-y-1">
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Mail className="w-3 h-3 mr-2" />
                              <span>{plan.email}</span>
                            </div>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Phone className="w-3 h-3 mr-2" />
                              <span>Phone not available</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Event name - top center */}
                        <div className="flex-1 text-center">
                          <p className="text-lg font-semibold text-muted-foreground">{plan.event_name}</p>
                        </div>
                        
                        {/* Status bubble - top right */}
                        <div className="flex items-center space-x-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2 ${getStatusColor(plan.status)}`}>
                            {getStatusIcon(plan.status)}
                            {plan.status.charAt(0).toUpperCase() + plan.status.slice(1)}
                          </span>
                        </div>
                      </div>
                      
                      {/* Payment Progress Bar */}
                      <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-muted-foreground text-left">Payment Progress</span>
                          <span className="text-sm font-medium">
                            {formatCurrency(plan.amount_paid)} / {formatCurrency(plan.total_amount)}
                          </span>
                        </div>
                        <Progress 
                          value={calculateProgressPercentage(plan.amount_paid, plan.total_amount)}
                          className="h-2"
                        />
                      </div>
                      
                      <div className="grid md:grid-cols-5 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground text-left">Amount Paid</p>
                          <p className="font-semibold text-left" style={{ color: '#12B974' }}>{formatCurrency(plan.amount_paid)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-left">Amount Remaining</p>
                          <p className="font-semibold text-left">
                            {plan.amount_remaining > 0 ? (
                              <span style={{ color: '#BA1F1F' }}>{formatCurrency(plan.amount_remaining)}</span>
                            ) : (
                              <span className="flex items-center gap-1" style={{ color: '#12B974' }}>
                                <Check className="w-4 h-4" />
                                Paid in Full
                              </span>
                            )}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-left">Next Payment Due</p>
                          <p className="font-semibold text-foreground text-left">
                            {plan.next_payment_due ? formatAustralianDate(plan.next_payment_due) : 'N/A'}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-left">Payment Method</p>
                          <p className="font-semibold text-foreground capitalize text-left">
                            {plan.payment_method === 'recurring' 
                              ? 'Auto Recurring' 
                              : plan.payment_method === 'bank-transfer' 
                                ? 'Bank Transfer' 
                                : plan.payment_method.replace('-', ' ')
                            }
                          </p>
                        </div>
                        <div className="flex items-end">
                          <Link to={`/admin/payment-plans/${plan.id}`} className="w-full">
                            <Button size="sm" variant="outline" className="w-full">
                              Manage Plan
                            </Button>
                          </Link>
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
