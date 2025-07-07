
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { MapPin } from "lucide-react";
import { EventDetailsView } from "./EventDetailsView";
import { PaymentPlanView } from "./PaymentPlanView";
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
  isPaymentPlan: boolean;
  onToggleChange: (isPaymentPlan: boolean) => void;
  formatCurrency: (amount: number) => string;
}

export const BookingCard = ({ 
  booking, 
  isPaymentPlan, 
  onToggleChange, 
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
        
        {/* Toggle Switch */}
        <div className="flex items-center space-x-4 bg-muted/20 p-3 rounded-lg">
          <span className={`text-sm font-medium transition-colors ${!isPaymentPlan ? 'text-foreground' : 'text-muted-foreground'}`}>
            Event Details
          </span>
          <Switch
            checked={isPaymentPlan}
            onCheckedChange={onToggleChange}
            className="data-[state=checked]:bg-primary"
          />
          <span className={`text-sm font-medium transition-colors ${isPaymentPlan ? 'text-foreground' : 'text-muted-foreground'}`}>
            Payment Plan
          </span>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {!isPaymentPlan ? (
          <>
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
          </>
        ) : (
          <PaymentPlanView
            invoiceNumber={booking.invoiceNumber}
            totalPrice={booking.totalPrice}
            paid={booking.paid}
            installments={booking.installments}
            formatCurrency={formatCurrency}
          />
        )}
      </CardContent>
    </Card>
  );
};
