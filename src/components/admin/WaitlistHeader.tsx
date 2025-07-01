
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search } from "lucide-react";
import { Link } from "react-router-dom";

interface WaitlistHeaderProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  totalEntries: number;
}

export const WaitlistHeader = ({ searchTerm, setSearchTerm, totalEntries }: WaitlistHeaderProps) => {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 animate-fade-in-up space-y-4 lg:space-y-0">
      <div className="flex items-center">
        <Link to="/admin" className="mr-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2 text-left">Waitlist Management</h1>
          <p className="text-muted-foreground text-left">Manage event waitlist and follow up with interested guests</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Input 
          placeholder="Search waitlist entries..." 
          className="w-full sm:w-64"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Button size="sm" variant="outline">
          <Search className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
