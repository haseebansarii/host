
import { TableHead } from "@/components/ui/table";
import { ChevronUp, ChevronDown } from "lucide-react";

interface SortableHeaderProps {
  field: string;
  currentSortBy: string;
  sortOrder: "asc" | "desc";
  onSort: (field: string) => void;
  children: React.ReactNode;
}

export const SortableHeader = ({ field, currentSortBy, sortOrder, onSort, children }: SortableHeaderProps) => (
  <TableHead 
    className="text-left cursor-pointer hover:bg-muted/50 transition-colors whitespace-nowrap" 
    onClick={() => onSort(field)}
  >
    <div className="flex items-center space-x-1">
      <span>{children}</span>
      {currentSortBy === field ? (
        sortOrder === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
      ) : (
        <ChevronUp className="w-4 h-4 opacity-30" />
      )}
    </div>
  </TableHead>
);
