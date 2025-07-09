import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Mail, Edit, Eye, Trash2, ChevronLeft, ChevronRight } from "lucide-react";

interface Customer {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  eventName: string;
  bookingStatus: string;
  joinDate: string;
  lastActivity: string;
}

interface CustomerTableProps {
  customers: Customer[];
  selectedCustomers: Set<number>;
  onSelectCustomer: (customerId: number, checked: boolean) => void;
  onSelectAll: (checked: boolean) => void;
  onEmailCustomer: (customer: Customer) => void;
  onEditCustomer: (customer: Customer) => void;
  onViewDetails: (customerId: number) => void;
  onDeleteCustomer: (customer: Customer) => void;
}

const CustomerTable = ({
  customers,
  selectedCustomers,
  onSelectCustomer,
  onSelectAll,
  onEmailCustomer,
  onEditCustomer,
  onViewDetails,
  onDeleteCustomer
}: CustomerTableProps) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Paid in full":
        return <Badge className="bg-green-500/20 text-green-500 hover:bg-green-500/20">{status}</Badge>;
      case "Payment Plan":
        return <Badge className="bg-blue-500/20 text-blue-500 hover:bg-blue-500/20">{status}</Badge>;
      case "Cancelled":
        return <Badge className="bg-[#371E1E] text-[#BA1F1F] hover:bg-[#371E1E]">{status}</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <div className="flex items-start space-x-3">
                <div className="flex flex-col items-start space-y-1 -mt-1">
                  <input
                    type="checkbox"
                    onChange={(e) => onSelectAll(e.target.checked)}
                    checked={selectedCustomers.size === customers.length && customers.length > 0}
                    className="mr-1"
                  />
                  <span className="text-xs text-muted-foreground">Select All</span>
                </div>
                <span className="-ml-2">Full Name</span>
              </div>
            </TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id} className="hover:bg-muted/30">
              <TableCell className="font-medium">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedCustomers.has(customer.id)}
                    onChange={(e) => onSelectCustomer(customer.id, e.target.checked)}
                  />
                  <span>{customer.fullName}</span>
                </div>
              </TableCell>
              <TableCell className="text-muted-foreground">{customer.email}</TableCell>
              <TableCell className="text-muted-foreground">{customer.phone}</TableCell>
              <TableCell>
                <div className="flex items-center justify-center space-x-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => onEmailCustomer(customer)}
                    title="Email Customer"
                  >
                    <Mail className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => onEditCustomer(customer)}
                    title="Edit Customer"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => onViewDetails(customer.id)}
                    title="View Details"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => onDeleteCustomer(customer)}
                    className="text-red-500 hover:text-red-700 hover:bg-[#371E1E]"
                    title="Remove Customer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
      {/* Pagination */}
      <div className="flex justify-end mt-4 pt-4 border-t">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <span>Page 1 of 3</span>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </>
  );
};

export default CustomerTable;