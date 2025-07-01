
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Save, Mail, Phone, Check } from "lucide-react";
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
  notes: string | null;
}

interface PaymentPlanOverviewProps {
  paymentPlan: PaymentPlan;
  planNotes: string;
  setPlanNotes: (notes: string) => void;
  onUpdateNotes: () => void;
}

export const PaymentPlanOverview = ({ 
  paymentPlan, 
  planNotes, 
  setPlanNotes, 
  onUpdateNotes 
}: PaymentPlanOverviewProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-center">Payment Plan Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Guest details moved to top left */}
        <div className="space-y-3 text-left mb-6">
          <h3 className="text-lg font-semibold text-foreground">{paymentPlan.guest_name}</h3>
          <div className="space-y-1">
            <div className="flex items-center text-sm text-muted-foreground">
              <Mail className="w-3 h-3 mr-2" />
              <span>{paymentPlan.email}</span>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Phone className="w-3 h-3 mr-2" />
              <span>Phone not available</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-muted-foreground text-sm text-left">Total Amount</p>
            <p className="font-semibold text-left">{formatCurrency(paymentPlan.total_amount)}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm text-left">Amount Paid</p>
            <p className="font-semibold text-left" style={{ color: '#12B974' }}>{formatCurrency(paymentPlan.amount_paid)}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm text-left">Amount Remaining</p>
            <p className="font-semibold text-left">
              {paymentPlan.amount_remaining > 0 ? (
                <span style={{ color: '#BA1F1F' }}>{formatCurrency(paymentPlan.amount_remaining)}</span>
              ) : (
                <span className="flex items-center gap-1" style={{ color: '#12B974' }}>
                  <Check className="w-4 h-4" />
                  Paid in Full
                </span>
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
            <Button onClick={onUpdateNotes} size="sm">
              <Save className="w-4 h-4 mr-2" />
              Save Notes
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
