
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Search, Calendar, Mail, DollarSign, Phone } from "lucide-react";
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
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingBookingId, setEditingBookingId] = useState<string | null>(null);
  const [editingNotes, setEditingNotes] = useState("");

  useEffect(() => {
    fetchBookings();
  }, [sortBy]);

  const fetchBookings = async () => {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order(sortBy, { ascending: false });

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

  const formatCurrency = (amount: number | null) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
  };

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
      
      <div className="px-6 py-16">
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
                        <TableHead className="text-left">Guest</TableHead>
                        <TableHead className="text-left">Event</TableHead>
                        <TableHead className="text-left">Room Type</TableHead>
                        <TableHead className="text-left">Booking Date</TableHead>
                        <TableHead className="text-left">Status</TableHead>
                        <TableHead className="text-left">Amount Paid</TableHead>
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
                            <p className="text-left">
                              {formatAustralianDate(booking.booking_date)}
                            </p>
                          </TableCell>
                          <TableCell>
                            <Badge className={`${getStatusColor(booking.status)}`}>
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <p className="flex items-center font-medium text-left" style={{ color: '#12B974' }}>
                              <DollarSign className="w-4 h-4 mr-1" />
                              {formatCurrency(booking.amount_paid)}
                            </p>
                          </TableCell>
                          <TableCell>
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
