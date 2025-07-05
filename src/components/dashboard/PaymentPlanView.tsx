
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CreditCard, Clock } from "lucide-react";
import { Link } from "react-router-dom";

interface Installment {
  date: string;
  amount: number;
  paid: boolean;
  paidDate?: string;
}

interface PaymentPlanViewProps {
  invoiceNumber: string;
  totalPrice: number;
  paid: number;
  installments: Installment[];
  formatCurrency: (amount: number) => string;
}

export const PaymentPlanView = ({ 
  invoiceNumber, 
  totalPrice, 
  paid, 
  installments, 
  formatCurrency 
}: PaymentPlanViewProps) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-muted-foreground">Invoice:</span>
            <span className="font-semibold text-foreground">{invoiceNumber}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-muted-foreground">Total Price:</span>
            <span className="font-semibold text-foreground">{formatCurrency(totalPrice)}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-muted-foreground">Total Paid:</span>
            <span className="font-semibold text-[hsl(var(--progress-paid))]">{formatCurrency(paid)}</span>
          </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-muted-foreground">Remaining:</span>
              <span className="font-semibold text-[#BA1F1F]">{formatCurrency(totalPrice - paid)}</span>
            </div>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center">
            <CreditCard className="w-5 h-5 mr-2" />
            Payment Schedule
          </h3>
          <div className="space-y-2">
            {installments.map((installment, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${installment.paid ? 'bg-[hsl(var(--progress-paid))]' : 'bg-muted'}`} />
                  <div>
                    <span className="text-sm font-medium text-foreground">{installment.date}</span>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="w-3 h-3 mr-1" />
                      {installment.paid ? `Paid ${installment.paidDate}` : 'Pending'}
                    </div>
                  </div>
                </div>
                <span className={`font-semibold ${installment.paid ? 'text-[hsl(var(--progress-paid))]' : 'text-foreground'}`}>
                  {formatCurrency(installment.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <Progress 
        value={(paid / totalPrice) * 100} 
        className="w-full bg-[#BA1F1F] [&>div]:bg-[hsl(var(--progress-paid))]" 
      />
      
        <div className="flex justify-center space-x-2 pt-4">
          <Link to="/extra-payment">
            <Button 
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <CreditCard className="w-4 h-4 mr-2" />
              Make an Extra Payment
            </Button>
          </Link>
          <Link to="/admin/manage-plan">
            <Button 
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Manage Plan
            </Button>
          </Link>
        </div>
    </div>
  );
};
