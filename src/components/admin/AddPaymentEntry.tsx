
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Plus } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface NewPayment {
  amount: string;
  payment_date: string;
  payment_method: string;
  notes: string;
}

interface AddPaymentEntryProps {
  newPayment: NewPayment;
  setNewPayment: (payment: NewPayment) => void;
  selectedDate: Date | undefined;
  setSelectedDate: (date: Date | undefined) => void;
  onAddPayment: () => void;
}

export const AddPaymentEntry = ({
  newPayment,
  setNewPayment,
  selectedDate,
  setSelectedDate,
  onAddPayment
}: AddPaymentEntryProps) => {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-center">Add Payment Entry</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium text-left block mb-2">Amount</label>
          <Input
            type="number"
            value={newPayment.amount}
            onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
            placeholder="0.00"
          />
        </div>
        
        <div>
          <label className="text-sm font-medium text-left block mb-2">Payment Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !selectedDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => {
                  setSelectedDate(date);
                  if (date) {
                    setNewPayment({ ...newPayment, payment_date: format(date, "yyyy-MM-dd") });
                  }
                }}
                initialFocus
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
        </div>
        
        <div>
          <label className="text-sm font-medium text-left block mb-2">Payment Method</label>
          <select
            className="w-full p-2 border border-border rounded-md bg-background"
            value={newPayment.payment_method}
            onChange={(e) => setNewPayment({ ...newPayment, payment_method: e.target.value })}
          >
            <option value="card">Card</option>
            <option value="bank-transfer">Bank Transfer</option>
            <option value="cash">Cash</option>
          </select>
        </div>
        
        <div>
          <label className="text-sm font-medium text-left block mb-2">Notes</label>
          <Textarea
            value={newPayment.notes}
            onChange={(e) => setNewPayment({ ...newPayment, notes: e.target.value })}
            placeholder="Optional notes about this payment..."
            rows={2}
          />
        </div>
        
        <div className="flex justify-end">
          <Button onClick={onAddPayment} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Payment Entry
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
