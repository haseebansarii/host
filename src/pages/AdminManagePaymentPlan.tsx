
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { PaymentPlanOverview } from "@/components/admin/PaymentPlanOverview";
import { AddPaymentEntry } from "@/components/admin/AddPaymentEntry";
import { PaymentHistory } from "@/components/admin/PaymentHistory";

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
            <PaymentPlanOverview
              paymentPlan={paymentPlan}
              planNotes={planNotes}
              setPlanNotes={setPlanNotes}
              onUpdateNotes={updatePlanNotes}
            />

            <AddPaymentEntry
              newPayment={newPayment}
              setNewPayment={setNewPayment}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              onAddPayment={addPaymentEntry}
            />
          </div>

          <div className="mt-8">
            <PaymentHistory paymentEntries={paymentEntries} />
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminManagePaymentPlan;
