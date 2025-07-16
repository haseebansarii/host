import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft, CreditCard, Calendar, DollarSign, User, Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const PaymentPlanSetup = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    guestName: '',
    email: '',
    phone: '',
    eventName: 'Tasmania Paranormal Getaway',
    totalAmount: 1200,
    depositAmount: 300,
    paymentFrequency: 'monthly',
    numberOfPayments: 3,
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculatePayments = () => {
    const remainingAmount = formData.totalAmount - formData.depositAmount;
    const monthlyPayment = remainingAmount / formData.numberOfPayments;
    return {
      deposit: formData.depositAmount,
      monthlyPayment: monthlyPayment,
      remainingAmount: remainingAmount
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const remainingAmount = formData.totalAmount - formData.depositAmount;
      
      const { data, error } = await supabase
        .from('payment_plans')
        .insert({
          guest_name: formData.guestName,
          email: formData.email,
          event_name: formData.eventName,
          event_id: eventId,
          total_amount: formData.totalAmount,
          amount_paid: formData.depositAmount,
          amount_remaining: remainingAmount,
          payment_method: 'recurring',
          status: 'active',
          notes: formData.notes
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Payment Plan Created",
        description: `Payment plan for ${formData.guestName} has been set up successfully.`,
      });

      navigate(`/event/${eventId}`);
    } catch (error) {
      console.error('Error creating payment plan:', error);
      toast({
        title: "Error",
        description: "Failed to create payment plan. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const payments = calculatePayments();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center mb-8">
            <Link to={`/event/${eventId}`} className="mr-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Payment Plan Setup</h1>
              <p className="text-muted-foreground">Set up a flexible payment plan for your event</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Payment Plan Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Guest Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium flex items-center">
                      <User className="w-4 h-4 mr-2" />
                      Guest Information
                    </h3>
                    
                    <div>
                      <Label htmlFor="guestName">Full Name *</Label>
                      <Input
                        id="guestName"
                        value={formData.guestName}
                        onChange={(e) => handleInputChange('guestName', e.target.value)}
                        placeholder="Enter your full name"
                        required
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your.email@example.com"
                        required
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+61 400 000 000"
                        className="mt-1"
                      />
                    </div>
                  </div>

                  {/* Payment Configuration */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium flex items-center">
                      <DollarSign className="w-4 h-4 mr-2" />
                      Payment Configuration
                    </h3>
                    
                    <div>
                      <Label htmlFor="totalAmount">Total Event Cost (AUD)</Label>
                      <Input
                        id="totalAmount"
                        type="number"
                        value={formData.totalAmount}
                        onChange={(e) => handleInputChange('totalAmount', parseInt(e.target.value))}
                        min="1"
                        required
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="depositAmount">Deposit Amount (AUD)</Label>
                      <Input
                        id="depositAmount"
                        type="number"
                        value={formData.depositAmount}
                        onChange={(e) => handleInputChange('depositAmount', parseInt(e.target.value))}
                        min="1"
                        max={formData.totalAmount - 1}
                        required
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="paymentFrequency">Payment Frequency</Label>
                      <Select
                        value={formData.paymentFrequency}
                        onValueChange={(value) => handleInputChange('paymentFrequency', value)}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="fortnightly">Fortnightly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="numberOfPayments">Number of Payments</Label>
                      <Select
                        value={formData.numberOfPayments.toString()}
                        onValueChange={(value) => handleInputChange('numberOfPayments', parseInt(value))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select number of payments" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2">2 payments</SelectItem>
                          <SelectItem value="3">3 payments</SelectItem>
                          <SelectItem value="4">4 payments</SelectItem>
                          <SelectItem value="5">5 payments</SelectItem>
                          <SelectItem value="6">6 payments</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                      placeholder="Any special requirements or notes..."
                      rows={3}
                      className="mt-1"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008] font-semibold"
                  >
                    {isSubmitting ? 'Creating Payment Plan...' : 'Set Up Payment Plan'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Payment Summary */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Payment Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">Event Details</h3>
                  <div className="bg-muted/20 rounded-lg p-3 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Event:</span>
                      <span className="font-medium">{formData.eventName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Cost:</span>
                      <span className="font-medium">AUD ${formData.totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Payment Breakdown</h3>
                  <div className="space-y-3">
                    <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3 border border-green-200 dark:border-green-800">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-green-700 dark:text-green-400 font-medium">Deposit (Today)</span>
                          <Badge variant="secondary" className="ml-2 text-xs">Required</Badge>
                        </div>
                        <span className="font-bold text-green-700 dark:text-green-400">
                          AUD ${payments.deposit.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-blue-700 dark:text-blue-400 font-medium">
                            {formData.numberOfPayments} {formData.paymentFrequency} payments
                          </span>
                        </div>
                        <span className="font-bold text-blue-700 dark:text-blue-400">
                          AUD ${Math.round(payments.monthlyPayment).toLocaleString()} each
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-border pt-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Remaining Balance:</span>
                        <span className="font-bold">AUD ${payments.remainingAmount.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/20 rounded-lg p-4">
                  <h4 className="font-medium mb-2">How it Works</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Pay your deposit to secure your spot</li>
                    <li>• Remaining balance split into {formData.numberOfPayments} equal payments</li>
                    <li>• Payments automatically charged {formData.paymentFrequency}</li>
                    <li>• Full payment completed before event date</li>
                  </ul>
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

export default PaymentPlanSetup;