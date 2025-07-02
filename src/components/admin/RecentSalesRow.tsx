
import { Link } from "react-router-dom";
import { Payment } from "@/hooks/useAdminData";
import { RecentSalesActions } from "./RecentSalesActions";
import { formatAustralianDate } from "@/utils/dateFormat";

interface RecentSalesRowProps {
  payment: Payment;
  isFulfilled: boolean;
  onToggleFulfillment: (paymentId: string) => void;
  onIssueRefund: (paymentId: string, amount: string) => void;
}

export const RecentSalesRow = ({ 
  payment, 
  isFulfilled, 
  onToggleFulfillment, 
  onIssueRefund 
}: RecentSalesRowProps) => {
  const getStatusText = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'Deposit';
      case 'Completed':
        return 'Paid';
      default:
        return status;
    }
  };

  return (
    <tr className={`border-b border-border hover:bg-muted/30 transition-colors ${isFulfilled ? 'bg-green-50 dark:bg-green-950/20' : ''}`}>
      <td className="p-4 text-foreground text-sm pl-6 text-left">{payment.invoice}</td>
      <td className="p-4 text-foreground text-sm pl-6 text-left">{formatAustralianDate(payment.date)}</td>
      <td className="p-4 pl-6 text-left">
        <Link 
          to={`/admin/customer/${payment.customerId}`}
          className="text-foreground text-sm hover:text-primary transition-colors cursor-pointer"
        >
          {payment.customer}
        </Link>
      </td>
      <td className="p-4 text-muted-foreground text-sm pl-6 text-left">{payment.event}</td>
      <td className="p-4 text-foreground font-semibold text-sm pl-6 text-left">${payment.amount}</td>
      <td className="p-4 pl-6 text-left">
        <span className={`px-2 py-1 rounded-full text-xs ${
          isFulfilled 
            ? 'bg-green-500/20 text-green-500'
            : payment.status === 'Completed' 
              ? 'bg-green-500/20 text-green-500' 
              : 'bg-yellow/20 text-yellow'
        }`}>
          {isFulfilled ? 'Fulfilled' : getStatusText(payment.status)}
        </span>
      </td>
      <td className="p-4 pl-6 text-left">
        <RecentSalesActions
          payment={payment}
          isFulfilled={isFulfilled}
          onToggleFulfillment={onToggleFulfillment}
          onIssueRefund={onIssueRefund}
        />
      </td>
    </tr>
  );
};
