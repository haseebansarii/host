
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import { Customer } from "@/hooks/useAdminData";

interface CustomerSearchProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filteredCustomers: Customer[];
}

const CustomerSearch = ({ searchTerm, setSearchTerm, filteredCustomers }: CustomerSearchProps) => {
  if (!searchTerm) return null;

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold text-foreground mb-4">Search Results</h2>
      <Card className="bg-card border-border">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left p-4 text-muted-foreground text-sm">Customer</th>
                  <th className="text-left p-4 text-muted-foreground text-sm">Events</th>
                  <th className="text-left p-4 text-muted-foreground text-sm">Total</th>
                  <th className="text-left p-4 text-muted-foreground text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="border-b border-border hover:bg-muted/30">
                    <td className="p-4">
                      <div>
                        <Link 
                          to={`/admin/customer/${customer.id}`}
                          className="font-medium text-foreground hover:text-primary transition-colors cursor-pointer"
                        >
                          {customer.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">{customer.email}</p>
                      </div>
                    </td>
                    <td className="p-4 text-foreground">{customer.events}</td>
                    <td className="p-4 text-foreground">${customer.totalSpent}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        customer.status === 'Active' 
                          ? 'bg-green-500/20 text-green-500' 
                          : 'bg-yellow/20 text-yellow'
                      }`}>
                        {customer.status}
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

export default CustomerSearch;
