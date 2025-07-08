import { Link } from "react-router-dom";
import { Payment } from "@/hooks/useAdminData";
import PaymentStatusBadge from "./PaymentStatusBadge";
import PaymentActions from "./PaymentActions";

interface PaymentRowProps {
  payment: Payment;
  isFulfilled: boolean;
  onToggleFulfillment: (paymentId: string) => void;
  onRefund: (paymentId: string, amount: string) => void;
}

const PaymentRow = ({ 
  payment, 
  isFulfilled, 
  onToggleFulfillment, 
  onRefund 
}: PaymentRowProps) => {
  return (
    <tr 
      key={payment.id} 
      className={`border-b border-border hover:bg-muted/30 transition-colors ${
        isFulfilled ? 'bg-green-50 dark:bg-green-950/20' : ''
      }`}
    >
      <td className="p-4 text-foreground font-medium text-sm">{payment.invoice}</td>
      <td className="p-4 text-foreground text-sm">{payment.dateDisplay}</td>
      <td className="p-4">
        <Link 
          to={`/admin/customer/${payment.customerId}`}
          className="font-medium text-foreground hover:text-primary transition-colors cursor-pointer text-sm"
        >
          {payment.customer}
        </Link>
      </td>
      <td className="p-4 text-muted-foreground text-sm">{payment.event}</td>
      <td className="p-4 text-foreground font-semibold">${payment.amount}</td>
      <td className="p-4">
        <PaymentStatusBadge status={payment.status} isFulfilled={isFulfilled} />
      </td>
      <td className="p-4">
        <PaymentActions
          payment={payment}
          isFulfilled={isFulfilled}
          onToggleFulfillment={onToggleFulfillment}
          onRefund={onRefund}
        />
      </td>
    </tr>
  );
};

export default PaymentRow;