import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Mail, Phone, MessageCircle, ArrowLeft, Send } from "lucide-react";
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
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Support Centre</h1>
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
                  <Button className="w-full bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]" asChild>
                    <a href="mailto:rob@athleticahq.com.au">
                      <Send className="w-4 h-4 mr-2" />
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
                  <Button className="w-full bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]" asChild>
                    <a href="tel:+61400015030">
                      <Phone className="w-4 h-4 mr-2" />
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
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                      <AccordionTrigger className="hover:no-underline">How do I make changes to my booking?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Contact us via email or phone at least 30 days before your event date to make changes to your booking.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                      <AccordionTrigger className="hover:no-underline">What's included in the event price?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Each event includes accommodation, guided tours, paranormal investigations, and all meals as specified in the event details.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                      <AccordionTrigger className="hover:no-underline">Can I get a refund?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Refund policies vary by event. Please refer to our Terms & Conditions or contact support for specific refund information.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4">
                      <AccordionTrigger className="hover:no-underline">What should I bring to the paranormal investigation?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Please bring comfortable walking shoes, warm clothing, and any personal items you might need. All paranormal investigation equipment will be provided.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5">
                      <AccordionTrigger className="hover:no-underline">Is accommodation included in the event price?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Yes, accommodation is included for all multi-day events. You'll be staying in historic locations that are part of the paranormal experience.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-6">
                      <AccordionTrigger className="hover:no-underline">What if I have dietary requirements?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Please let us know about any dietary requirements when booking. We can accommodate most dietary needs including vegetarian, vegan, and gluten-free options.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-7">
                      <AccordionTrigger className="hover:no-underline">Can I attend if I'm a beginner to paranormal investigation?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Absolutely! Our events are designed for all experience levels. Our expert guides will teach you proper investigation techniques and equipment use.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-8">
                      <AccordionTrigger className="hover:no-underline">What is your cancellation policy?</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Cancellations must be made at least 60 days before the event date for a full refund. Cancellations between 30-60 days receive a 50% refund. No refunds for cancellations less than 30 days before the event.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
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