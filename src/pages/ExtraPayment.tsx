import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { CreditCard, Building2, ArrowLeft, Copy } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const ExtraPayment = () => {
  const [paymentMethod, setPaymentMethod] = useState("credit_card");
  const [amount, setAmount] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle payment submission logic here
    console.log("Processing payment:", { paymentMethod, amount });
    toast({
      title: "Payment Processing",
      description: "Your payment is being processed. You will receive a confirmation shortly.",
    });
  };

  const handleCopyBankDetails = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied to clipboard",
        description: "Bank details have been copied to your clipboard.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy bank details.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center mb-8 animate-fade-in-up">
            <Link to="/dashboard" className="mr-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Make an Extra Payment</h1>
              <p className="text-muted-foreground">Pay additional amounts towards your booking</p>
            </div>
          </div>

          <Card className="bg-card border-border animate-fade-in-up">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Payment Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="amount">Payment Amount (AUD)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-4">
                  <Label>Payment Method</Label>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="flex items-center space-x-2 p-4 border border-border rounded-lg">
                      <RadioGroupItem value="credit_card" id="credit_card" />
                      <Label htmlFor="credit_card" className="flex items-center cursor-pointer flex-1">
                        <CreditCard className="w-5 h-5 mr-3 text-primary" />
                        <div>
                          <div className="font-medium">Credit Card</div>
                          <div className="text-sm text-muted-foreground">Pay securely with your credit or debit card</div>
                        </div>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2 p-4 border border-border rounded-lg">
                      <RadioGroupItem value="bank_transfer" id="bank_transfer" />
                      <Label htmlFor="bank_transfer" className="flex items-center cursor-pointer flex-1">
                        <Building2 className="w-5 h-5 mr-3 text-primary" />
                        <div>
                          <div className="font-medium">Bank Transfer (EFT)</div>
                          <div className="text-sm text-muted-foreground">Direct bank transfer or EFT</div>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Credit Card Form */}
                {paymentMethod === "credit_card" && (
                  <div className="space-y-4 p-4 border border-border rounded-lg bg-muted/20">
                    <h3 className="font-medium text-foreground mb-3">Credit Card Details</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <Label htmlFor="cardName">Cardholder Name</Label>
                        <Input
                          id="cardName"
                          placeholder="John Doe"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input
                          id="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          maxLength={19}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiryDate">Expiry Date</Label>
                          <Input
                            id="expiryDate"
                            placeholder="MM/YY"
                            value={expiryDate}
                            onChange={(e) => setExpiryDate(e.target.value)}
                            maxLength={5}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            placeholder="123"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                            maxLength={4}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bank Transfer Details */}
                {paymentMethod === "bank_transfer" && (
                  <div className="space-y-4 p-4 border border-border rounded-lg bg-muted/20">
                    <h3 className="font-medium text-foreground mb-3">Bank Transfer Details</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Transfer your payment to the following account and use your booking reference as the payment description:
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-background rounded border">
                        <div>
                          <span className="text-sm text-muted-foreground">Account Name:</span>
                          <p className="font-medium">Robbie Coad</p>
                        </div>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleCopyBankDetails("Robbie Coad")}
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-background rounded border">
                        <div>
                          <span className="text-sm text-muted-foreground">BSB:</span>
                          <p className="font-medium">085-005</p>
                        </div>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleCopyBankDetails("085-005")}
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-background rounded border">
                        <div>
                          <span className="text-sm text-muted-foreground">Account Number:</span>
                          <p className="font-medium">580-137-678</p>
                        </div>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleCopyBankDetails("580-137-678")}
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="flex justify-between items-center p-3 bg-background rounded border">
                        <div>
                          <span className="text-sm text-muted-foreground">Reference:</span>
                          <p className="font-medium">INV-2024-001</p>
                        </div>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleCopyBankDetails("INV-2024-001")}
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="text-sm text-muted-foreground">
                      <p className="mb-2"><strong>Important:</strong></p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Please include your booking reference number in the payment description</li>
                        <li>Bank transfers may take 1-3 business days to process</li>
                        <li>You will receive a confirmation email once payment is received</li>
                      </ul>
                    </div>
                  </div>
                )}

                <Button type="submit" className="w-full bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]" size="lg">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Process Payment
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default ExtraPayment;