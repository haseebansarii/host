
interface RecentSalesHeaderProps {
  sortConfig: { key: string | null; direction: string };
  onSort: (key: string) => void;
}

export const RecentSalesHeader = ({ sortConfig, onSort }: RecentSalesHeaderProps) => {
  const getSortIcon = (key: string) => {
    if (sortConfig.key === key) {
      return sortConfig.direction === 'asc' ? '↑' : '↓';
    }
    return '';
  };

  return (
    <thead>
      <tr className="border-b border-border">
        <th 
          className="text-left p-4 pl-6 font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
          onClick={() => onSort('invoice')}
        >
          Invoice {getSortIcon('invoice')}
        </th>
        <th 
          className="text-left p-4 pl-6 font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
          onClick={() => onSort('date')}
        >
          Date {getSortIcon('date')}
        </th>
        <th 
          className="text-left p-4 pl-6 font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
          onClick={() => onSort('customer')}
        >
          Customer {getSortIcon('customer')}
        </th>
        <th 
          className="text-left p-4 pl-6 font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
          onClick={() => onSort('event')}
        >
          Event {getSortIcon('event')}
        </th>
        <th 
          className="text-left p-4 pl-6 font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
          onClick={() => onSort('amount')}
        >
          Amount {getSortIcon('amount')}
        </th>
        <th className="text-left p-4 pl-6 font-medium text-muted-foreground">Status</th>
        <th className="text-left p-4 pl-6 font-medium text-muted-foreground">Actions</th>
      </tr>
    </thead>
  );
};
