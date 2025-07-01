
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign } from "lucide-react";
import { formatAustralianDate } from "@/utils/dateFormat";

interface PaymentEntry {
  id: string;
  amount: number;
  payment_date: string;
  payment_method: string;
  notes: string | null;
  status: string;
}

interface PaymentHistoryProps {
  paymentEntries: PaymentEntry[];
}

export const PaymentHistory = ({ paymentEntries }: PaymentHistoryProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
  };

  return (
    <Card className="bg-card border-border">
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
  );
};
