import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, ArrowLeft, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useIsMobile } from "@/hooks/use-mobile";

const EventDetails = () => {
  const { id } = useParams();
  const { profile } = useAuth();
  const isMobile = useIsMobile();

  // Mock event data - in real app, this would fetch based on the ID
  const eventDetails = {
    id: id,
    title: "Tasmania Paranormal Getaway",
    dates: "12th February 2026",
    location: "Tasmania, Australia",
    summary: "Join us for an unforgettable paranormal adventure in one of Australia's most haunted locations. Experience historic haunts, dramatic locations, and eerie encounters in the beautiful and mysterious island of Tasmania.",
    price: "$2,400 AUD",
    status: "upcoming",
    maxParticipants: 20,
    spotsRemaining: 8
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {!isMobile && <VerticalSidebar />}
      <div className={`${!isMobile ? 'md:ml-16' : ''} flex flex-col flex-1`}>
        <Navigation />
        
        <div className="flex-1 px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-8">
              <Link to="/dashboard">
                <Button variant="ghost" size="sm" className="mr-4">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Event Details</h1>
                <p className="text-muted-foreground">Complete information about your booking</p>
              </div>
            </div>

            <Card className="bg-card border-border animate-fade-in-up">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-2xl text-foreground mb-4">{eventDetails.title}</CardTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="w-5 h-5 mr-2" />
                        <span>{eventDetails.dates}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-5 h-5 mr-2" />
                        <span>{eventDetails.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-5 h-5 mr-2" />
                        <span>{eventDetails.spotsRemaining} spots remaining</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 mr-2" />
                        <span>Status: {eventDetails.status}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">{eventDetails.price}</p>
                    <p className="text-sm text-muted-foreground">per person</p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Event Summary</h3>
                  <p className="text-muted-foreground leading-relaxed">{eventDetails.summary}</p>
                </div>
                
                  <div className="border-t border-border pt-6">
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      {/* Only show Join Waitlist if user hasn't already joined */}
                      {!profile?.member_status && (
                        <Button 
                          className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
                          size="lg"
                        >
                          Join Waitlist
                        </Button>
                      )}
                      <Link to="/manage-booking">
                        <Button 
                          variant="outline" 
                          size="lg"
                          className="flex items-center space-x-2"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>Manage Booking</span>
                        </Button>
                      </Link>
                    </div>
                  </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default EventDetails;