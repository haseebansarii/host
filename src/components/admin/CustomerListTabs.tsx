
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CustomerListType } from "@/hooks/useCustomerManagement";

interface CustomerListTabsProps {
  activeList: CustomerListType;
  onListChange: (list: CustomerListType) => void;
  counts: {
    all: number;
    nextRoom: number;
    vip: number;
  };
}

export const CustomerListTabs = ({ activeList, onListChange, counts }: CustomerListTabsProps) => {
  return (
    <div className="flex items-center space-x-2 mb-6">
      <Button
        variant={activeList === "all" ? "default" : "outline"}
        onClick={() => onListChange("all")}
        className="flex items-center space-x-2"
      >
        <span>All Customers</span>
        <Badge variant="secondary">{counts.all}</Badge>
      </Button>
      
      <Button
        variant={activeList === "next-room" ? "default" : "outline"}
        onClick={() => onListChange("next-room")}
        className="flex items-center space-x-2"
      >
        <span>Next Room</span>
        <Badge variant="secondary">{counts.nextRoom}</Badge>
      </Button>
      
      <Button
        variant={activeList === "vip" ? "default" : "outline"}
        onClick={() => onListChange("vip")}
        className="flex items-center space-x-2"
      >
        <span>VIP</span>
        <Badge variant="secondary">{counts.vip}</Badge>
      </Button>
    </div>
  );
};
