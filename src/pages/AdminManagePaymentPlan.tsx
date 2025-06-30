import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ArrowLeft, Calendar as CalendarIcon, DollarSign, Plus, Save } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { formatAustralianDate } from "@/utils/dateFormat";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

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
  notes: string | null;
}

interface PaymentEntry {
  id: string;
  amount: number;
  payment_date: string;
  payment_method: string;
  notes: string | null;
  status: string;
}

const AdminManagePaymentPlan = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [paymentPlan, setPaymentPlan] = useState<PaymentPlan | null>(null);
  const [paymentEntries, setPaymentEntries] = useState<PaymentEntry[]>([]);
  const [newPayment, setNewPayment] = useState({
    amount: '',
    payment_date: '',
    payment_method: 'card',
    notes: ''
  });
  const [planNotes, setPlanNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date>();

  useEffect(() => {
    if (id) {
      fetchPaymentPlan();
      fetchPaymentEntries();
    }
  }, [id]);

  const fetchPaymentPlan = async () => {
    try {
      const { data, error } = await supabase
        .from('payment_plans')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setPaymentPlan(data);
      setPlanNotes(data.notes || '');
    } catch (error) {
      console.error('Error fetching payment plan:', error);
      toast({
        title: "Error",
        description: "Failed to load payment plan details.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchPaymentEntries = async () => {
    try {
      const { data, error } = await supabase
        .from('payment_entries')
        .select('*')
        .eq('payment_plan_id', id)
        .order('payment_date', { ascending: false });

      if (error) throw error;
      setPaymentEntries(data || []);
    } catch (error) {
      console.error('Error fetching payment entries:', error);
    }
  };

  const addPaymentEntry = async () => {
    if (!newPayment.amount || !newPayment.payment_date) {
      toast({
        title: "Error",
        description: "Please fill in amount and payment date.",
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('payment_entries')
        .insert({
          payment_plan_id: id,
          amount: parseFloat(newPayment.amount),
          payment_date: newPayment.payment_date,
          payment_method: newPayment.payment_method,
          notes: newPayment.notes || null,
          status: 'completed'
        });

      if (error) throw error;

      // Update payment plan amounts
      const newAmountPaid = (paymentPlan?.amount_paid || 0) + parseFloat(newPayment.amount);
      const newAmountRemaining = (paymentPlan?.total_amount || 0) - newAmountPaid;

      await supabase
        .from('payment_plans')
        .update({
          amount_paid: newAmountPaid,
          amount_remaining: newAmountRemaining,
          status: newAmountRemaining <= 0 ? 'completed' : 'active'
        })
        .eq('id', id);

      toast({
        title: "Success",
        description: "Payment entry added successfully."
      });

      setNewPayment({
        amount: '',
        payment_date: '',
        payment_method: 'card',
        notes: ''
      });
      setSelectedDate(undefined);
      fetchPaymentPlan();
      fetchPaymentEntries();
    } catch (error) {
      console.error('Error adding payment entry:', error);
      toast({
        title: "Error",
        description: "Failed to add payment entry.",
        variant: "destructive"
      });
    }
  };

  const updatePlanNotes = async () => {
    try {
      const { error } = await supabase
        .from('payment_plans')
        .update({ notes: planNotes })
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Notes updated successfully."
      });
    } catch (error) {
      console.error('Error updating notes:', error);
      toast({
        title: "Error",
        description: "Failed to update notes.",
        variant: "destructive"
      });
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  if (!paymentPlan) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Payment plan not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <Link to="/admin/payment-plans" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Payment Plans
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Manage Payment Plan</h1>
                <p className="text-muted-foreground">{paymentPlan.guest_name} - {paymentPlan.event_name}</p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Payment Plan Overview */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-center">Payment Plan Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-muted-foreground text-sm text-left">Guest Name</p>
                    <p className="font-semibold text-left">{paymentPlan.guest_name}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm text-left">Email</p>
                    <p className="font-semibold text-left">{paymentPlan.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm text-left">Total Amount</p>
                    <p className="font-semibold text-left">{formatCurrency(paymentPlan.total_amount)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm text-left">Amount Paid</p>
                    <p className="font-semibold text-left" style={{ color: '#183A2F' }}>{formatCurrency(paymentPlan.amount_paid)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm text-left">Amount Remaining</p>
                    <p className="font-semibold text-left">
                      {paymentPlan.amount_remaining > 0 ? (
                        <span style={{ color: '#BA1F1F' }}>{formatCurrency(paymentPlan.amount_remaining)}</span>
                      ) : (
                        <span className="text-green-500">Paid in Full ✅</span>
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm text-left">Next Payment Due</p>
                    <p className="font-semibold text-left">
                      {paymentPlan.next_payment_due ? formatAustralianDate(paymentPlan.next_payment_due) : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm text-left">Payment Method</p>
                    <p className="font-semibold capitalize text-left">{paymentPlan.payment_method.replace('-', ' ')}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm text-left">Status</p>
                    <p className="font-semibold capitalize text-left">{paymentPlan.status}</p>
                  </div>
                </div>

                <div>
                  <p className="text-muted-foreground text-sm mb-2 text-left">Plan Notes</p>
                  <Textarea
                    value={planNotes}
                    onChange={(e) => setPlanNotes(e.target.value)}
                    placeholder="Add notes about this payment plan..."
                    rows={3}
                  />
                  <div className="flex justify-end mt-2">
                    <Button onClick={updatePlanNotes} size="sm">
                      <Save className="w-4 h-4 mr-2" />
                      Save Notes
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Add New Payment */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-center">Add Payment Entry</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-left block mb-2">Amount</label>
                  <Input
                    type="number"
                    value={newPayment.amount}
                    onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
                    placeholder="0.00"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-left block mb-2">Payment Date</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !selectedDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={(date) => {
                          setSelectedDate(date);
                          if (date) {
                            setNewPayment({ ...newPayment, payment_date: format(date, "yyyy-MM-dd") });
                          }
                        }}
                        initialFocus
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-left block mb-2">Payment Method</label>
                  <select
                    className="w-full p-2 border border-border rounded-md bg-background"
                    value={newPayment.payment_method}
                    onChange={(e) => setNewPayment({ ...newPayment, payment_method: e.target.value })}
                  >
                    <option value="card">Card</option>
                    <option value="bank-transfer">Bank Transfer</option>
                    <option value="cash">Cash</option>
                  </select>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-left block mb-2">Notes</label>
                  <Textarea
                    value={newPayment.notes}
                    onChange={(e) => setNewPayment({ ...newPayment, notes: e.target.value })}
                    placeholder="Optional notes about this payment..."
                    rows={2}
                  />
                </div>
                
                <div className="flex justify-end">
                  <Button onClick={addPaymentEntry} className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Payment Entry
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment History */}
          <Card className="bg-card border-border mt-8">
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
            </CardHeader>
            <CardContent>
              {paymentEntries.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No payment entries yet.</p>
              ) : (
                <div className="space-y-4">
                  {paymentEntries.map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-green-500/20 rounded-full">
                          <DollarSign className="w-4 h-4 text-green-500" />
                        </div>
                        <div>
                          <p className="font-semibold">{formatCurrency(entry.amount)}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatAustralianDate(entry.payment_date)} • {entry.payment_method}
                          </p>
                          {entry.notes && <p className="text-sm text-muted-foreground mt-1">{entry.notes}</p>}
                        </div>
                      </div>
                      <div className="text-sm text-green-500 font-medium capitalize">
                        {entry.status}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminManagePaymentPlan;
