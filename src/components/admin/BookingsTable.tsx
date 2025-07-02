
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar } from "lucide-react";
import { SortableHeader } from "./BookingsTableHeader";
import { BookingRow } from "./BookingRow";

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

interface BookingsTableProps {
  bookings: Booking[];
  sortBy: string;
  sortOrder: "asc" | "desc";
  onSort: (field: string) => void;
  editingBookingId: string | null;
  editingNotes: string;
  onEditNotes: (booking: Booking) => void;
  onNotesChange: (notes: string) => void;
  onSaveNotes: () => void;
  onCancelEdit: () => void;
  onDeleteBooking: (bookingId: string) => void;
}

export const BookingsTable = ({
  bookings,
  sortBy,
  sortOrder,
  onSort,
  editingBookingId,
  editingNotes,
  onEditNotes,
  onNotesChange,
  onSaveNotes,
  onCancelEdit,
  onDeleteBooking
}: BookingsTableProps) => {
  if (bookings.length === 0) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            All Bookings (0)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Bookings Found</h3>
            <p className="text-muted-foreground">No bookings have been made yet.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calendar className="w-5 h-5 mr-2" />
          All Bookings ({bookings.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <SortableHeader field="guest_name" currentSortBy={sortBy} sortOrder={sortOrder} onSort={onSort}>
                  Guest
                </SortableHeader>
                <SortableHeader field="event_name" currentSortBy={sortBy} sortOrder={sortOrder} onSort={onSort}>
                  Event
                </SortableHeader>
                <SortableHeader field="room_type" currentSortBy={sortBy} sortOrder={sortOrder} onSort={onSort}>
                  Room Type
                </SortableHeader>
                <SortableHeader field="booking_date" currentSortBy={sortBy} sortOrder={sortOrder} onSort={onSort}>
                  Booking Date
                </SortableHeader>
                <SortableHeader field="amount_paid" currentSortBy={sortBy} sortOrder={sortOrder} onSort={onSort}>
                  Amount Paid
                </SortableHeader>
                <SortableHeader field="status" currentSortBy={sortBy} sortOrder={sortOrder} onSort={onSort}>
                  Status
                </SortableHeader>
                <th className="text-left font-medium text-muted-foreground p-4">Actions</th>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <BookingRow
                  key={booking.id}
                  booking={booking}
                  isEditingNotes={editingBookingId === booking.id}
                  editingNotes={editingNotes}
                  onEditNotes={onEditNotes}
                  onNotesChange={onNotesChange}
                  onSaveNotes={onSaveNotes}
                  onCancelEdit={onCancelEdit}
                  onDeleteBooking={onDeleteBooking}
                />
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};
