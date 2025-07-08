import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { ArrowLeft, User, CreditCard, Calendar, Save, CalendarIcon, Edit } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const AdminManagePlan = () => {
  const { id } = useParams();
  const [isEditing, setIsEditing] = useState(false);
  
  // Mock payment plan data - would be fetched based on ID
  const [planData, setPlanData] = useState({
    id: id || "1",
    guestName: "John Smith",
    email: "john@example.com",
    eventName: "Tasmania Paranormal Getaway",
    totalAmount: 2400,
    amountPaid: 800,
    amountRemaining: 1600,
    nextPaymentDue: "2025-01-15",
    paymentMethod: "recurring",
    status: "active",
    notes: "Customer prefers monthly installments"
  });

  const [date, setDate] = useState<Date>();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD'
    }).format(amount);
  };

  const progressPercentage = (planData.amountPaid / planData.totalAmount) * 100;

  const handleSave = () => {
    // Save changes logic here
    setIsEditing(false);
    console.log("Saving plan data:", planData);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div className="flex items-center">
              <Link to="/admin/payment-plans" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Manage Payment Plan</h1>
                <p className="text-muted-foreground">Edit payment plan details and schedule</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
               {isEditing ? (
                 <>
                   <Button 
                     onClick={handleSave}
                     className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
                   >
                     <Save className="w-4 h-4 mr-2" />
                     Save Changes
                   </Button>
                   <Button variant="outline" onClick={() => setIsEditing(false)}>
                     Cancel
                   </Button>
                 </>
               ) : (
                 <Button 
                   onClick={() => setIsEditing(true)}
                   className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
                 >
                   <Edit className="w-4 h-4 mr-2" />
                   Edit Plan
                 </Button>
               )}
            </div>
          </div>

          <div className="space-y-6">
            {/* Customer Info Card */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2 text-white" />
                  Customer Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="guestName">Guest Name</Label>
                    <Input
                      id="guestName"
                      value={planData.guestName}
                      onChange={(e) => setPlanData({...planData, guestName: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={planData.email}
                      onChange={(e) => setPlanData({...planData, email: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="eventName">Event Name</Label>
                  <Input
                    id="eventName"
                    value={planData.eventName}
                    onChange={(e) => setPlanData({...planData, eventName: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Payment Overview Card */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Payment Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="totalAmount">Total Amount</Label>
                    <Input
                      id="totalAmount"
                      type="number"
                      value={planData.totalAmount}
                      onChange={(e) => setPlanData({...planData, totalAmount: Number(e.target.value)})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label htmlFor="amountPaid">Amount Paid</Label>
                    <Input
                      id="amountPaid"
                      type="number"
                      value={planData.amountPaid}
                      onChange={(e) => setPlanData({...planData, amountPaid: Number(e.target.value)})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label>Amount Remaining</Label>
                    <div className="text-2xl font-bold text-[#BA1F1F]">
                      {formatCurrency(planData.totalAmount - planData.amountPaid)}
                    </div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Payment Progress</span>
                    <span>{Math.round(progressPercentage)}%</span>
                  </div>
                  <div className="w-full bg-[hsl(var(--progress-remaining))] rounded-full h-3">
                    <div 
                      className="bg-[#12B974] h-3 rounded-full transition-all duration-300" 
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Paid: {formatCurrency(planData.amountPaid)}</span>
                    <span>Remaining: {formatCurrency(planData.totalAmount - planData.amountPaid)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Schedule Card */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Payment Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="grid md:grid-cols-2 gap-4">
                   <div>
                     <Label>Next Payment Due</Label>
                     <Popover>
                       <PopoverTrigger asChild>
                         <Button
                           variant="outline"
                           className={cn(
                             "w-full justify-start text-left font-normal",
                             !date && "text-muted-foreground"
                           )}
                           disabled={!isEditing}
                         >
                           <CalendarIcon className="mr-2 h-4 w-4" />
                           {date ? format(date, "PPP") : planData.nextPaymentDue ? format(new Date(planData.nextPaymentDue), "PPP") : <span>Pick a date</span>}
                         </Button>
                       </PopoverTrigger>
                       <PopoverContent className="w-auto p-0" align="start">
                         <CalendarComponent
                           mode="single"
                           selected={date || (planData.nextPaymentDue ? new Date(planData.nextPaymentDue) : undefined)}
                           onSelect={(newDate) => {
                             setDate(newDate);
                             if (newDate) {
                               setPlanData({...planData, nextPaymentDue: format(newDate, "yyyy-MM-dd")});
                             }
                           }}
                           initialFocus
                           className="pointer-events-auto"
                         />
                       </PopoverContent>
                     </Popover>
                   </div>
                  <div>
                    <Label htmlFor="paymentMethod">Payment Method</Label>
                    <select 
                      className="w-full p-2 border border-border rounded-md bg-background"
                      value={planData.paymentMethod}
                      onChange={(e) => setPlanData({...planData, paymentMethod: e.target.value})}
                      disabled={!isEditing}
                    >
                      <option value="recurring">Auto Recurring</option>
                      <option value="one-off">One-off</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="status">Status</Label>
                  <select 
                    className="w-full p-2 border border-border rounded-md bg-background"
                    value={planData.status}
                    onChange={(e) => setPlanData({...planData, status: e.target.value})}
                    disabled={!isEditing}
                  >
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="overdue">Overdue</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <textarea
                    id="notes"
                    className="w-full p-2 border border-border rounded-md bg-background min-h-[100px]"
                    value={planData.notes}
                    onChange={(e) => setPlanData({...planData, notes: e.target.value})}
                    disabled={!isEditing}
                    placeholder="Add notes about this payment plan..."
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminManagePlan;