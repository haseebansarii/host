import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Mail, Phone, MessageCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Support = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardSidebar />
      <div className="lg:pl-72">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-8 animate-fade-in-up">
              <Link to="/dashboard" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Support Center</h1>
                <p className="text-muted-foreground">Get help with your paranormal adventure bookings</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground flex items-center">
                    <Mail className="w-5 h-5 mr-2" />
                    Email Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Send us an email and we'll get back to you within 24 hours.
                  </p>
                  <Button className="w-full" asChild>
                    <a href="mailto:rob@athleticahq.com.au">
                      Send Email
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-card border-border animate-fade-in-up animate-delay-200">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground flex items-center">
                    <Phone className="w-5 h-5 mr-2" />
                    Phone Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Call us directly for immediate assistance with your booking.
                  </p>
                  <Button className="w-full" asChild>
                    <a href="tel:+61400015030">
                      Call +61 400 015 030
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-card border-border animate-fade-in-up animate-delay-400 md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground flex items-center">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Frequently Asked Questions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">How do I make changes to my booking?</h3>
                      <p className="text-muted-foreground">Contact us via email or phone at least 30 days before your event date to make changes to your booking.</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">What's included in the event price?</h3>
                      <p className="text-muted-foreground">Each event includes accommodation, guided tours, paranormal investigations, and all meals as specified in the event details.</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">Can I get a refund?</h3>
                      <p className="text-muted-foreground">Refund policies vary by event. Please refer to our Terms & Conditions or contact support for specific refund information.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default Support;