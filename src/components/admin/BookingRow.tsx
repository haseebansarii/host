
import { TableCell, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, DollarSign, Edit, Trash } from "lucide-react";
import { formatAustralianDate } from "@/utils/dateFormat";
import { AdminNotesDialog } from "./AdminNotesDialog";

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

interface BookingRowProps {
  booking: Booking;
  isEditingNotes: boolean;
  editingNotes: string;
  onEditNotes: (booking: Booking) => void;
  onNotesChange: (notes: string) => void;
  onSaveNotes: () => void;
  onCancelEdit: () => void;
  onDeleteBooking: (bookingId: string) => void;
}

export const BookingRow = ({
  booking,
  isEditingNotes,
  editingNotes,
  onEditNotes,
  onNotesChange,
  onSaveNotes,
  onCancelEdit,
  onDeleteBooking
}: BookingRowProps) => {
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

  return (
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
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEditNotes(booking)}
            className="h-8 w-8 p-0"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDeleteBooking(booking.id)}
            className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/50"
          >
            <Trash className="h-4 w-4" />
          </Button>
        </div>
        <AdminNotesDialog
          isOpen={isEditingNotes}
          onOpenChange={(open) => !open && onCancelEdit()}
          guestName={booking.guest_name}
          existingNotes={booking.notes || ""}
          editingNotes={editingNotes}
          onNotesChange={onNotesChange}
          onSave={onSaveNotes}
          onCancel={onCancelEdit}
          onTriggerClick={() => onEditNotes(booking)}
        />
      </TableCell>
    </TableRow>
  );
};
