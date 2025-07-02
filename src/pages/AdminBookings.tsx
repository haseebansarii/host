
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useState } from "react";
import { useBookingsData } from "@/hooks/useBookingsData";
import { BookingsHeader } from "@/components/admin/BookingsHeader";
import { BookingsTable } from "@/components/admin/BookingsTable";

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
  const [editingBookingId, setEditingBookingId] = useState<string | null>(null);
  const [editingNotes, setEditingNotes] = useState("");
  
  const {
    bookings,
    loading,
    sortBy,
    sortOrder,
    updateBookingNotes,
    deleteBooking,
    handleSort
  } = useBookingsData();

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

  const handleDeleteBooking = async (bookingId: string) => {
    if (confirm("Are you sure you want to delete this booking? This action cannot be undone.")) {
      await deleteBooking(bookingId);
    }
  };

  const filteredBookings = bookings.filter(booking =>
    booking.guest_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.event_name.toLowerCase().includes(searchTerm.toLowerCase())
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
          <BookingsHeader
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            bookingsCount={filteredBookings.length}
          />

          <BookingsTable
            bookings={filteredBookings}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            editingBookingId={editingBookingId}
            editingNotes={editingNotes}
            onEditNotes={handleEditNotes}
            onNotesChange={setEditingNotes}
            onSaveNotes={handleSaveNotes}
            onCancelEdit={handleCancelEdit}
            onDeleteBooking={handleDeleteBooking}
          />
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminBookings;
