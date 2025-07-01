
import { ChevronUp, ChevronDown } from "lucide-react";

interface RecentSalesHeaderProps {
  sortConfig: { key: string | null; direction: string };
  onSort: (key: string) => void;
}

export const RecentSalesHeader = ({ sortConfig, onSort }: RecentSalesHeaderProps) => {
  const getSortIcon = (columnKey: string) => {
    if (sortConfig.key !== columnKey) {
      return <ChevronUp className="w-4 h-4 text-muted-foreground opacity-50" />;
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="w-4 h-4 text-primary" />
      : <ChevronDown className="w-4 h-4 text-primary" />;
  };

  return (
    <thead className="border-b border-border">
      <tr>
        <th className="text-left p-4 text-muted-foreground text-sm pl-6">
          <button 
            onClick={() => onSort('invoice')}
            className="flex items-center space-x-1 hover:text-foreground transition-colors"
          >
            <span>Invoice</span>
            {getSortIcon('invoice')}
          </button>
        </th>
        <th className="text-left p-4 text-muted-foreground text-sm pl-6">
          <button 
            onClick={() => onSort('date')}
            className="flex items-center space-x-1 hover:text-foreground transition-colors"
          >
            <span>Date</span>
            {getSortIcon('date')}
          </button>
        </th>
        <th className="text-left p-4 text-muted-foreground text-sm pl-6">
          <button 
            onClick={() => onSort('customer')}
            className="flex items-center space-x-1 hover:text-foreground transition-colors"
          >
            <span>Customer</span>
            {getSortIcon('customer')}
          </button>
        </th>
        <th className="text-left p-4 text-muted-foreground text-sm pl-6">
          <button 
            onClick={() => onSort('event')}
            className="flex items-center space-x-1 hover:text-foreground transition-colors"
          >
            <span>Event</span>
            {getSortIcon('event')}
          </button>
        </th>
        <th className="text-left p-4 text-muted-foreground text-sm pl-6">
          <button 
            onClick={() => onSort('amount')}
            className="flex items-center space-x-1 hover:text-foreground transition-colors"
          >
            <span>Amount</span>
            {getSortIcon('amount')}
          </button>
        </th>
        <th className="text-left p-4 text-muted-foreground text-sm pl-6">
          <button 
            onClick={() => onSort('status')}
            className="flex items-center space-x-1 hover:text-foreground transition-colors"
          >
            <span>Status</span>
            {getSortIcon('status')}
          </button>
        </th>
        <th className="text-left p-4 text-muted-foreground text-sm w-12 pl-6">
          Actions
        </th>
      </tr>
    </thead>
  );
};
