import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Search, Calendar, Mail, DollarSign, Phone, Edit, ChevronUp, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { formatAustralianDate } from "@/utils/dateFormat";
import { AdminNotesDialog } from "@/components/admin/AdminNotesDialog";

interface Booking {
  id: string;
  guest_name: string;
  email: string;
  event_name: string;
  booking_date: string;
  status: string;
  amount_paid: number | null;
  notes: string | null;
  phone?: string;
  room_type?: string;
}

const AdminBookings = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("booking_date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingBookingId, setEditingBookingId] = useState<string | null>(null);
  const [editingNotes, setEditingNotes] = useState("");

  useEffect(() => {
    fetchBookings();
  }, [sortBy, sortOrder]);

  const fetchBookings = async () => {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order(sortBy, { ascending: sortOrder === "asc" });

      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateBookingNotes = async (bookingId: string, notes: string) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ notes })
        .eq('id', bookingId);

      if (error) throw error;
      
      // Update local state
      setBookings(prev => prev.map(booking => 
        booking.id === bookingId ? { ...booking, notes } : booking
      ));
    } catch (error) {
      console.error('Error updating notes:', error);
    }
  };

  const handleEditNotes = (booking: Booking) => {
    setEditingBookingId(booking.id);
    setEditingNotes(booking.notes || "");
  };

  const handleSaveNotes = async () => {
    if (!editingBookingId) return;
    
    await updateBookingNotes(editingBookingId, editingNotes);
    setEditingBookingId(null);
    setEditingNotes("");
  };

  const handleCancelEdit = () => {
    setEditingBookingId(null);
    setEditingNotes("");
  };

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const filteredBookings = bookings.filter(booking =>
    booking.guest_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.event_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500/20 text-green-500';
      case 'pending':
        return 'bg-[#403514] text-[#E7B008]';
      case 'cancelled':
        return 'bg-red-500/20 text-red-500';
      default:
        return 'bg-gray-500/20 text-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Paid';
      case 'pending':
        return 'Deposit';
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  const formatCurrency = (amount: number | null) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
  };

  const SortableHeader = ({ field, children }: { field: string; children: React.ReactNode }) => (
    <TableHead 
      className="text-left cursor-pointer hover:bg-muted/50 transition-colors whitespace-nowrap" 
      onClick={() => handleSort(field)}
    >
      <div className="flex items-center space-x-1">
        <span>{children}</span>
        {sortBy === field ? (
          sortOrder === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />
        ) : (
          <ChevronUp className="w-4 h-4 opacity-30" />
        )}
      </div>
    </TableHead>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16 pb-32">
        <div className="max-w-7xl mx-auto">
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
                <p className="text-muted-foreground">Manage event bookings and reservations</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
              <Select value={sortBy} onValueChange={setSortBy}>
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
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Button size="sm" variant="outline">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                All Bookings ({filteredBookings.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {filteredBookings.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Bookings Found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? 'No bookings match your search criteria.' : 'No bookings have been made yet.'}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <SortableHeader field="guest_name">Guest</SortableHeader>
                        <SortableHeader field="event_name">Event</SortableHeader>
                        <SortableHeader field="room_type">Room Type</SortableHeader>
                        <SortableHeader field="booking_date">Booking Date</SortableHeader>
                        <SortableHeader field="amount_paid">Amount Paid</SortableHeader>
                        <SortableHeader field="status">Status</SortableHeader>
                        <TableHead className="text-left">Notes</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBookings.map((booking) => (
                        <TableRow key={booking.id}>
                          <TableCell>
                            <div className="space-y-1">
                              <p className="font-medium text-left">{booking.guest_name}</p>
                              <div className="text-sm text-muted-foreground">
                                <p className="flex items-center text-left">
                                  <Mail className="w-3 h-3 mr-1" />
                                  {booking.email}
                                </p>
                                {booking.phone && (
                                  <p className="flex items-center text-left">
                                    <Phone className="w-3 h-3 mr-1" />
                                    {booking.phone}
                                  </p>
                                )}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <p className="font-medium text-left">{booking.event_name}</p>
                          </TableCell>
                          <TableCell>
                            <p className="text-sm text-foreground text-left">
                              {booking.room_type || 'Not specified'}
                            </p>
                          </TableCell>
                          <TableCell>
                            <p className="text-left whitespace-nowrap">
                              {formatAustralianDate(booking.booking_date)}
                            </p>
                          </TableCell>
                          <TableCell>
                            <p className="flex items-center font-medium text-left" style={{ color: '#12B974' }}>
                              <DollarSign className="w-4 h-4 mr-1" />
                              {formatCurrency(booking.amount_paid)}
                            </p>
                          </TableCell>
                          <TableCell>
                            <Badge className={`${getStatusColor(booking.status)}`}>
                              {getStatusText(booking.status)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditNotes(booking)}
                              className="h-8 w-8 p-0"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <AdminNotesDialog
                              isOpen={editingBookingId === booking.id}
                              onOpenChange={(open) => !open && handleCancelEdit()}
                              guestName={booking.guest_name}
                              existingNotes={booking.notes || ""}
                              editingNotes={editingNotes}
                              onNotesChange={setEditingNotes}
                              onSave={handleSaveNotes}
                              onCancel={handleCancelEdit}
                              onTriggerClick={() => handleEditNotes(booking)}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminBookings;
