
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CreditCard, ShoppingCart, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";

const AdminStripeSettings = () => {
  const [stripeKey, setStripeKey] = useState("");
  const [isTestMode, setIsTestMode] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const { toast } = useToast();

  const handleConnectStripe = () => {
    if (!stripeKey.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid Stripe API key.",
        variant: "destructive",
      });
      return;
    }

    // TODO: Implement actual Stripe connection logic
    console.log("Connecting to Stripe with key:", stripeKey);
    setIsConnected(true);
    toast({
      title: "Success",
      description: "Stripe has been successfully connected!",
    });
  };

  const handleDisconnectStripe = () => {
    setStripeKey("");
    setIsConnected(false);
    toast({
      title: "Disconnected",
      description: "Stripe connection has been removed.",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center mb-8 animate-fade-in-up">
            <Link to="/admin" className="mr-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Stripe Integration</h1>
              <p className="text-muted-foreground">Configure payment processing for events and merchandise</p>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Stripe Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!isConnected ? (
                  <>
                    <Alert>
                      <AlertDescription>
                        You'll need a Stripe account and API key to process payments. 
                        Start with test mode to ensure everything works properly.
                      </AlertDescription>
                    </Alert>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="stripeKey">Stripe API Key</Label>
                        <Input
                          id="stripeKey"
                          type="password"
                          placeholder="sk_test_... or sk_live_..."
                          value={stripeKey}
                          onChange={(e) => setStripeKey(e.target.value)}
                        />
                        <p className="text-sm text-muted-foreground mt-1">
                          Find your API keys in your Stripe Dashboard
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="testMode"
                          checked={isTestMode}
                          onChange={(e) => setIsTestMode(e.target.checked)}
                        />
                        <Label htmlFor="testMode">Use Test Mode</Label>
                      </div>
                      
                      <Button onClick={handleConnectStripe}>
                        Connect Stripe
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="space-y-4">
                    <Alert>
                      <AlertDescription>
                        ✅ Stripe is connected and ready to process payments in {isTestMode ? 'test' : 'live'} mode.
                      </AlertDescription>
                    </Alert>
                    
                    <div className="flex space-x-4">
                      <Button variant="outline" onClick={handleDisconnectStripe}>
                        Disconnect Stripe
                      </Button>
                      <Button variant="outline" onClick={() => setIsTestMode(!isTestMode)}>
                        Switch to {isTestMode ? 'Live' : 'Test'} Mode
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Event Payments
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Accept payments for paranormal events and experiences.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>One-time payments</span>
                      <span className={isConnected ? "text-green-500" : "text-muted-foreground"}>
                        {isConnected ? "✓ Ready" : "Not configured"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Payment plans</span>
                      <span className={isConnected ? "text-green-500" : "text-muted-foreground"}>
                        {isConnected ? "✓ Ready" : "Not configured"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Store Payments
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Process payments for merchandise and products.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Product purchases</span>
                      <span className={isConnected ? "text-green-500" : "text-muted-foreground"}>
                        {isConnected ? "✓ Ready" : "Not configured"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping integration</span>
                      <span className="text-muted-foreground">Coming soon</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminStripeSettings;
