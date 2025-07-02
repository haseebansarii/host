
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search } from "lucide-react";
import { Link } from "react-router-dom";

interface BookingsHeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  bookingsCount: number;
}

export const BookingsHeader = ({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  bookingsCount
}: BookingsHeaderProps) => {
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Active Bookings</h1>
          <p className="text-muted-foreground">Manage event bookings and reservations ({bookingsCount})</p>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="booking_date">Booking Date</SelectItem>
            <SelectItem value="guest_name">Guest Name</SelectItem>
            <SelectItem value="event_name">Event Name</SelectItem>
            <SelectItem value="status">Status</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center space-x-2">
          <Input
            placeholder="Search bookings..."
            className="w-full sm:w-64"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <Button size="sm" variant="outline">
            <Search className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
