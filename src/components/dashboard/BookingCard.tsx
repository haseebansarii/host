
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, CalendarCheck, CheckCircle } from "lucide-react";
import { EventDetailsView } from "./EventDetailsView";
import { DashboardActions } from "./DashboardActions";

interface Installment {
  date: string;
  amount: number;
  paid: boolean;
  paidDate?: string;
}

interface Booking {
  id: number;
  event: string;
  date: string;
  totalPrice: number;
  paid: number;
  invoiceNumber: string;
  installments: Installment[];
}

interface BookingCardProps {
  booking: Booking;
  formatCurrency: (amount: number) => string;
}

export const BookingCard = ({ 
  booking, 
  formatCurrency 
}: BookingCardProps) => {
  // Format date from "12th February 2026" to "12 February, 2026"
  const formatDisplayDate = (dateStr: string) => {
    return dateStr.replace(/(\d+)(st|nd|rd|th)\s/, '$1 ').replace(' 2026', ', 2026');
  };

  return (
    <Card className="bg-card border-border animate-slide-in">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <CardTitle className="text-xl text-foreground">{booking.event}</CardTitle>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="confirmed" className="flex items-center space-x-1">
              <CheckCircle className="w-3 h-3" />
              <span>Confirmed</span>
            </Badge>
            <div className="flex items-center text-sm text-muted-foreground">
              <CalendarCheck className="w-4 h-4 mr-1" />
              {formatDisplayDate(booking.date)}
            </div>
          </div>
        </div>
        
      </CardHeader>
      
      <CardContent className="space-y-4">
        <EventDetailsView
          totalPrice={booking.totalPrice}
          paid={booking.paid}
          formatCurrency={formatCurrency}
          eventId={booking.id}
          eventTitle={booking.event}
        />
        <DashboardActions 
          eventId={booking.id}
          eventTitle={booking.event}
        />
      </CardContent>
    </Card>
  );
};
