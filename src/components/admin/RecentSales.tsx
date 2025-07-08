
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, ChevronUp, ChevronDown, MoreVertical, Check, RefreshCw, X } from "lucide-react";
import { Link } from "react-router-dom";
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
import { useState } from "react";

interface RecentSalesProps {
  payments: Payment[];
  sortConfig: { key: string | null; direction: string };
  onSort: (key: string) => void;
}

const RecentSales = ({ payments, sortConfig, onSort }: RecentSalesProps) => {
  const [fulfilledPayments, setFulfilledPayments] = useState<Set<string>>(new Set());

  const getSortIcon = (columnKey: string) => {
    if (sortConfig.key !== columnKey) {
      return <ChevronUp className="w-4 h-4 text-muted-foreground opacity-50" />;
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="w-4 h-4 text-primary" />
      : <ChevronDown className="w-4 h-4 text-primary" />;
  };

  const handleToggleFulfillment = (paymentId: string) => {
    setFulfilledPayments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(paymentId)) {
        newSet.delete(paymentId);
        console.log(`Marked payment ${paymentId} as unfulfilled`);
      } else {
        newSet.add(paymentId);
        console.log(`Marked payment ${paymentId} as fulfilled`);
      }
      return newSet;
    });
    // TODO: Update payment status in database
  };

  const handleIssueRefund = (paymentId: string, amount: string) => {
    console.log(`Issuing refund for payment ${paymentId}, amount: $${amount}`);
    // TODO: Implement actual refund logic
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
                  <th className="text-left p-4 text-muted-foreground text-sm w-12">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => {
                  const isFulfilled = fulfilledPayments.has(payment.id.toString());
                  return (
                    <tr key={payment.id} className={`border-b border-border hover:bg-muted/30 transition-colors ${isFulfilled ? 'bg-green-50 dark:bg-green-950/20' : ''}`}>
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
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          isFulfilled 
                            ? 'bg-green-500/20 text-green-500'
                            : payment.status === 'Completed' 
                              ? 'bg-green-500/20 text-green-500' 
                              : payment.status === 'Pending'
                                ? 'bg-[#252B47] text-[#385CEF]'
                                : 'bg-yellow/20 text-yellow'
                        }`}>
                          {isFulfilled 
                            ? 'Fulfilled' 
                            : payment.status === 'Completed' 
                              ? 'Paid'
                              : payment.status === 'Pending'
                                ? 'Deposit'
                                : payment.status
                          }
                        </span>
                      </td>
                      <td className="p-4">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => handleToggleFulfillment(payment.id.toString())}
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
                                    onClick={() => handleIssueRefund(payment.id.toString(), payment.amount.toString())}
                                    className="bg-red-600 hover:bg-red-700"
                                  >
                                    Issue Refund
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RecentSales;
