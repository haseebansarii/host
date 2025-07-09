import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, Mail, Plus } from "lucide-react";

interface CustomerManagementHeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCustomers: Set<number>;
  onEmailSelected: () => void;
  onAddCustomer: () => void;
}

const CustomerManagementHeader = ({
  searchTerm,
  setSearchTerm,
  selectedCustomers,
  onEmailSelected,
  onAddCustomer
}: CustomerManagementHeaderProps) => {
  return (
    <div className="flex items-center justify-between mb-8 animate-fade-in-up">
      <div className="flex items-center space-x-4">
        <Button variant="outline" size="sm" onClick={() => window.history.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Customer Management</h1>
          <p className="text-muted-foreground">Manage all customer accounts and details</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Input 
            placeholder="Search customers..." 
            className="w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button size="sm" variant="outline">
            <Search className="w-4 h-4" />
          </Button>
        </div>
        {selectedCustomers.size > 0 && (
          <Button 
            className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
            onClick={onEmailSelected}
          >
            <Mail className="w-4 h-4 mr-2" />
            Email {selectedCustomers.size} Selected
          </Button>
        )}
        <Button 
          className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
          onClick={onAddCustomer}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Customer
        </Button>
      </div>
    </div>
  );
};

export default CustomerManagementHeader;