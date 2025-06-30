
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Eye } from "lucide-react";

interface EventDetailsViewProps {
  totalPrice: number;
  paid: number;
  formatCurrency: (amount: number) => string;
}

export const EventDetailsView = ({ totalPrice, paid, formatCurrency }: EventDetailsViewProps) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <span className="text-muted-foreground text-sm">Total Price</span>
          <p className="font-semibold text-foreground text-lg">{formatCurrency(totalPrice)}</p>
        </div>
        <div className="space-y-2">
          <span className="text-muted-foreground text-sm">Amount Paid</span>
          <p className="font-semibold text-green-500 text-lg">{formatCurrency(paid)}</p>
        </div>
        <div className="space-y-2">
          <span className="text-muted-foreground text-sm">Remaining Balance</span>
          <p className="font-semibold text-yellow-500 text-lg">{formatCurrency(totalPrice - paid)}</p>
        </div>
      </div>
      
      <Progress value={(paid / totalPrice) * 100} className="w-full [&>div]:bg-green-500" />
      
      <div className="flex justify-center pt-4">
        <Button variant="outline" className="flex items-center space-x-2">
          <Eye className="w-4 h-4" />
          <span>View Event Details</span>
        </Button>
      </div>
    </div>
  );
};
