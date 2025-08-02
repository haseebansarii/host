import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CreditCard } from "lucide-react";
import { Payment } from "@/hooks/useAdminData";
import PaymentTableHeader from "./sales/PaymentTableHeader";
import PaymentRow from "./sales/PaymentRow";
import { useToast } from "@/hooks/use-toast";

interface RecentSalesProps {
  payments: Payment[];
  sortConfig: { key: string | null; direction: string };
  onSort: (key: string) => void;
}

const RecentSales = ({ payments, sortConfig, onSort }: RecentSalesProps) => {
  const { toast } = useToast();
  const [fulfilledPayments, setFulfilledPayments] = useState<Set<string>>(new Set());

  const handleToggleFulfillment = (paymentId: string) => {
    setFulfilledPayments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(paymentId)) {
        newSet.delete(paymentId);
        // Payment marked as unfulfilled
      } else {
        newSet.add(paymentId);
        // Payment marked as fulfilled
      }
      return newSet;
    });
    // Future: Update payment status in database
  };

  const handleIssueRefund = (paymentId: string, amount: string) => {
    // Future: Implement actual refund logic with Stripe integration
    toast({
      title: "Refund Processing",
      description: `Refund of $${amount} for payment ${paymentId} is being processed.`,
    });
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-semibold text-foreground flex items-center mb-6">
        <CreditCard className="w-6 h-6 mr-2" />
        Recent Sales
      </h2>
      
      <Card className="bg-card border-border animate-fade-in-up">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <PaymentTableHeader sortConfig={sortConfig} onSort={onSort} />
              <tbody>
                {payments.map((payment) => {
                  const isFulfilled = fulfilledPayments.has(payment.id.toString());
                  return (
                    <PaymentRow
                      key={payment.id}
                      payment={payment}
                      isFulfilled={isFulfilled}
                      onToggleFulfillment={handleToggleFulfillment}
                      onRefund={handleIssueRefund}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RecentSales;