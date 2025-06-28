
import { Card, CardContent } from "@/components/ui/card";
import { CreditCard, ChevronUp, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { Payment } from "@/hooks/useAdminData";

interface RecentSalesProps {
  payments: Payment[];
  sortConfig: { key: string | null; direction: string };
  onSort: (key: string) => void;
}

const RecentSales = ({ payments, sortConfig, onSort }: RecentSalesProps) => {
  const getSortIcon = (columnKey: string) => {
    if (sortConfig.key !== columnKey) {
      return <ChevronUp className="w-4 h-4 text-muted-foreground opacity-50" />;
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="w-4 h-4 text-primary" />
      : <ChevronDown className="w-4 h-4 text-primary" />;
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
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left p-4 text-muted-foreground text-sm">
                    <button 
                      onClick={() => onSort('invoice')}
                      className="flex items-center space-x-1 hover:text-foreground transition-colors"
                    >
                      <span>Invoice</span>
                      {getSortIcon('invoice')}
                    </button>
                  </th>
                  <th className="text-left p-4 text-muted-foreground text-sm">
                    <button 
                      onClick={() => onSort('date')}
                      className="flex items-center space-x-1 hover:text-foreground transition-colors"
                    >
                      <span>Date</span>
                      {getSortIcon('date')}
                    </button>
                  </th>
                  <th className="text-left p-4 text-muted-foreground text-sm">
                    <button 
                      onClick={() => onSort('customer')}
                      className="flex items-center space-x-1 hover:text-foreground transition-colors"
                    >
                      <span>Customer</span>
                      {getSortIcon('customer')}
                    </button>
                  </th>
                  <th className="text-left p-4 text-muted-foreground text-sm">
                    <button 
                      onClick={() => onSort('event')}
                      className="flex items-center space-x-1 hover:text-foreground transition-colors"
                    >
                      <span>Event</span>
                      {getSortIcon('event')}
                    </button>
                  </th>
                  <th className="text-left p-4 text-muted-foreground text-sm">
                    <button 
                      onClick={() => onSort('amount')}
                      className="flex items-center space-x-1 hover:text-foreground transition-colors"
                    >
                      <span>Amount</span>
                      {getSortIcon('amount')}
                    </button>
                  </th>
                  <th className="text-left p-4 text-muted-foreground text-sm">
                    <button 
                      onClick={() => onSort('status')}
                      className="flex items-center space-x-1 hover:text-foreground transition-colors"
                    >
                      <span>Status</span>
                      {getSortIcon('status')}
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id} className="border-b border-border hover:bg-muted/30">
                    <td className="p-4 text-foreground font-medium">{payment.invoice}</td>
                    <td className="p-4 text-foreground">{payment.dateDisplay}</td>
                    <td className="p-4">
                      <Link 
                        to={`/admin/customer/${payment.customerId}`}
                        className="font-medium text-foreground hover:text-primary transition-colors cursor-pointer"
                      >
                        {payment.customer}
                      </Link>
                    </td>
                    <td className="p-4 text-muted-foreground text-sm">{payment.event}</td>
                    <td className="p-4 text-foreground font-semibold">${payment.amount}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        payment.status === 'Completed' 
                          ? 'bg-green-500/20 text-green-500' 
                          : 'bg-yellow/20 text-yellow'
                      }`}>
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RecentSales;
