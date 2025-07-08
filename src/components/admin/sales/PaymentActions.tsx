import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Check, X } from "lucide-react";
import RefundDialog from "./RefundDialog";

interface PaymentActionsProps {
  payment: {
    id: number;
    customer: string;
    amount: number;
  };
  isFulfilled: boolean;
  onToggleFulfillment: (paymentId: string) => void;
  onRefund: (paymentId: string, amount: string) => void;
}

const PaymentActions = ({ 
  payment, 
  isFulfilled, 
  onToggleFulfillment, 
  onRefund 
}: PaymentActionsProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={() => onToggleFulfillment(payment.id.toString())}
          className="cursor-pointer"
        >
          {isFulfilled ? (
            <>
              <X className="mr-2 h-4 w-4" />
              Mark as Unfulfilled
            </>
          ) : (
            <>
              <Check className="mr-2 h-4 w-4" />
              Mark as Fulfilled
            </>
          )}
        </DropdownMenuItem>
        <RefundDialog payment={payment} onRefund={onRefund} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PaymentActions;