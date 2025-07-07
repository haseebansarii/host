
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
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
  return (
    <Card className="bg-card border-border animate-slide-in">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <CardTitle className="text-xl text-foreground">{booking.event}</CardTitle>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-1" />
            {booking.date}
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
