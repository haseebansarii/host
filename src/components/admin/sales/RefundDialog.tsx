import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { RefreshCw } from "lucide-react";

interface RefundDialogProps {
  payment: {
    id: number;
    customer: string;
    amount: number;
  };
  onRefund: (paymentId: string, amount: string) => void;
}

const RefundDialog = ({ payment, onRefund }: RefundDialogProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <DropdownMenuItem
          onSelect={(e) => e.preventDefault()}
          className="cursor-pointer text-red-600 focus:text-red-600"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Issue Refund
        </DropdownMenuItem>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Issue Refund</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to issue a refund for ${payment.amount} to {payment.customer}? 
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => onRefund(payment.id.toString(), payment.amount.toString())}
            className="bg-red-600 hover:bg-red-700"
          >
            Issue Refund
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default RefundDialog;