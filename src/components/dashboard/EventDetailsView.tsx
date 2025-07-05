
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Eye } from "lucide-react";
import { Link } from "react-router-dom";

interface EventDetailsViewProps {
  totalPrice: number;
  paid: number;
  formatCurrency: (amount: number) => string;
  eventId?: number;
  eventTitle?: string;
}

export const EventDetailsView = ({ totalPrice, paid, formatCurrency, eventId, eventTitle }: EventDetailsViewProps) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <span className="text-muted-foreground text-sm">Total Price</span>
          <p className="font-semibold text-foreground text-lg">{formatCurrency(totalPrice)}</p>
        </div>
        <div className="space-y-2">
          <span className="text-muted-foreground text-sm">Amount Paid</span>
          <p className="font-semibold text-lg dark:text-[#183A2F] light:text-[#12B974]">{formatCurrency(paid)}</p>
        </div>
        <div className="space-y-2">
          <span className="text-muted-foreground text-sm">Remaining Balance</span>
          <p className="font-semibold text-lg dark:text-[#371E1E] light:text-[#BA1F1F]">{formatCurrency(totalPrice - paid)}</p>
        </div>
      </div>
      
      <Progress 
        value={(paid / totalPrice) * 100} 
        className="w-full bg-[hsl(var(--progress-remaining))] [&>div]:bg-[hsl(var(--progress-paid))]" 
      />
      
      <div className="flex justify-center pt-4">
        <Button variant="outline" className="flex items-center space-x-2" asChild>
          <Link to={`/event-details/${eventId}`}>
            <Eye className="w-4 h-4" />
            <span>View Event Details</span>
          </Link>
        </Button>
      </div>
    </div>
  );
};
