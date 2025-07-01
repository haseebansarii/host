
import { Button } from "@/components/ui/button";
import { MoreVertical, Check, X, RefreshCw } from "lucide-react";
import { Payment } from "@/hooks/useAdminData";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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

interface RecentSalesActionsProps {
  payment: Payment;
  isFulfilled: boolean;
  onToggleFulfillment: (paymentId: string) => void;
  onIssueRefund: (paymentId: string, amount: string) => void;
}

export const RecentSalesActions = ({
  payment,
  isFulfilled,
  onToggleFulfillment,
  onIssueRefund
}: RecentSalesActionsProps) => {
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
                onClick={() => onIssueRefund(payment.id.toString(), payment.amount.toString())}
                className="bg-red-600 hover:bg-red-700"
              >
                Issue Refund
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
