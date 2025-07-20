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
import CountryCodeSelector from "@/components/CountryCodeSelector";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const PaymentPlanSetup = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    countryCode: '+61',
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
            guest_name: `${formData.firstName} ${formData.lastName}`.trim(),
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
        description: `Payment plan for ${formData.firstName} ${formData.lastName} has been set up successfully.`,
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

          <div className="space-y-6">
            {/* Card 1: Payment Plan Details */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Payment Plan Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      placeholder="First name"
                      required
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      placeholder="Last name"
                      required
                      className="mt-1"
                    />
                  </div>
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
                  <div className="flex gap-2 mt-1">
                    <CountryCodeSelector
                      value={formData.countryCode}
                      onValueChange={(value) => handleInputChange('countryCode', value)}
                      className="w-32"
                    />
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="400 000 000"
                      className="flex-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Card 2: Payment Configuration */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="w-5 h-5 mr-2" />
                  Payment Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="totalAmount">Event Cost (AUD)</Label>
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
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </CardContent>
            </Card>

            {/* Card 3: Payment Summary */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Payment Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800 text-center">
                    <DollarSign className="w-6 h-6 mx-auto mb-2 text-green-600" />
                    <p className="text-sm text-muted-foreground">Deposit Required Today</p>
                    <p className="font-bold text-green-700 dark:text-green-400">
                      AUD ${payments.deposit.toLocaleString()}
                    </p>
                  </div>
                  
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800 text-center">
                    <Calendar className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                    <p className="text-sm text-muted-foreground">Number of Payments Remaining</p>
                    <p className="font-bold text-blue-700 dark:text-blue-400">
                      {formData.numberOfPayments} payments
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800 text-center">
                    <CreditCard className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                    <p className="text-sm text-muted-foreground">Amount Per Payment</p>
                    <p className="font-bold text-purple-700 dark:text-purple-400">
                      AUD ${Math.round(payments.monthlyPayment).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="bg-muted/20 rounded-lg p-4">
                  <h4 className="font-medium mb-2">Event Details</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Event:</span>
                      <span className="font-medium">{formData.eventName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Cost:</span>
                      <span className="font-medium">AUD ${formData.totalAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-2">
                      <span className="font-medium">Remaining Balance:</span>
                      <span className="font-bold">AUD ${payments.remainingAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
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
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default PaymentPlanSetup;