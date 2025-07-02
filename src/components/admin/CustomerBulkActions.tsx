
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Mail, ChevronDown } from "lucide-react";
import { CustomerListType } from "@/hooks/useCustomerManagement";

interface CustomerBulkActionsProps {
  selectedCount: number;
  onEmailSelected: (listType?: CustomerListType) => void;
  onSelectAll: () => void;
  isAllSelected: boolean;
}

export const CustomerBulkActions = ({ 
  selectedCount, 
  onEmailSelected, 
  onSelectAll, 
  isAllSelected 
}: CustomerBulkActionsProps) => {
  return (
    <div className="flex items-center space-x-2 mb-4">
      <Button
        variant="outline"
        onClick={onSelectAll}
        size="sm"
      >
        {isAllSelected ? "Deselect All" : "Select All"}
      </Button>
      
      {selectedCount > 0 && (
        <span className="text-sm text-muted-foreground">
          {selectedCount} selected
        </span>
      )}
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <Mail className="w-4 h-4 mr-2" />
            Email Options
            <ChevronDown className="w-4 h-4 ml-2" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => onEmailSelected()}>
            Email Selected ({selectedCount})
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onEmailSelected("all")}>
            Email All Customers
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onEmailSelected("next-room")}>
            Email Next Room Only
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onEmailSelected("vip")}>
            Email VIP Only
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
