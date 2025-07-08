import { ChevronUp, ChevronDown } from "lucide-react";

interface PaymentTableHeaderProps {
  sortConfig: { key: string | null; direction: string };
  onSort: (key: string) => void;
}

const PaymentTableHeader = ({ sortConfig, onSort }: PaymentTableHeaderProps) => {
  const getSortIcon = (columnKey: string) => {
    if (sortConfig.key !== columnKey) {
      return <ChevronUp className="w-4 h-4 text-muted-foreground opacity-50" />;
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="w-4 h-4 text-primary" />
      : <ChevronDown className="w-4 h-4 text-primary" />;
  };

  const columns = [
    { key: 'invoice', label: 'Invoice' },
    { key: 'date', label: 'Date' },
    { key: 'customer', label: 'Customer' },
    { key: 'event', label: 'Event' },
    { key: 'amount', label: 'Amount' },
    { key: 'status', label: 'Status' },
  ];

  return (
    <thead className="border-b border-border">
      <tr>
        {columns.map((column) => (
          <th key={column.key} className="text-left p-4 text-muted-foreground text-sm">
            <button 
              onClick={() => onSort(column.key)}
              className="flex items-center space-x-1 hover:text-foreground transition-colors"
            >
              <span>{column.label}</span>
              {getSortIcon(column.key)}
            </button>
          </th>
        ))}
        <th className="text-left p-4 text-muted-foreground text-sm w-12">
          Actions
        </th>
      </tr>
    </thead>
  );
};

export default PaymentTableHeader;