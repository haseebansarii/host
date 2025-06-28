
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, ArrowLeft, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useIsMobile } from "@/hooks/use-mobile";

const CompletedEvents = () => {
  const { profile } = useAuth();
  const isMobile = useIsMobile();

  // Mock data for completed events
  const completedEvents = [
    {
      id: 1,
      title: "Ghost Hunt Experience - Melbourne",
      date: "15th October 2024",
      location: "Old Melbourne Gaol",
      status: "Completed",
      summary: "An incredible night exploring the haunted corridors of Australia's most notorious prison.",
      itineraryLink: "#"
    },
    {
      id: 2,
      title: "Paranormal Investigation - Sydney",
      date: "22nd September 2024", 
      location: "Quarantine Station",
      status: "Completed",
      summary: "Uncovered mysterious activities in the historic quarantine facilities.",
      itineraryLink: "#"
    }
  ];

  const firstName = profile?.full_name?.split(' ')[0] || 'User';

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
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Completed Events</h1>
                <p className="text-muted-foreground">Your paranormal adventure history</p>
              </div>
            </div>

            {completedEvents.length > 0 ? (
              <div className="space-y-6">
                {completedEvents.map((event) => (
                  <Card key={event.id} className="bg-card border-border animate-fade-in-up hover:scale-[1.02] transition-transform duration-300">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-xl text-foreground mb-2">{event.title}</CardTitle>
                          <div className="flex items-center space-x-4 text-muted-foreground text-sm">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {event.date}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              {event.location}
                            </div>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-500 font-medium">
                          {event.status}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">{event.summary}</p>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <Link to={`/event-itinerary/${event.id}`}>
                          <Button variant="outline" size="sm" className="flex items-center">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Itinerary
                          </Button>
                        </Link>
                        <Link to={`/share-experience/${event.id}`}>
                          <Button variant="ghost" size="sm" className="text-primary">
                            Share Experience
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-card border-border text-center py-12">
                <CardContent>
                  <div className="max-w-md mx-auto">
                    <Clock className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">No Completed Events Yet</h3>
                    <p className="text-muted-foreground mb-6">
                      You haven't completed any paranormal adventures yet. Book your first event to get started!
                    </p>
                    <Link to="/events">
                      <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                        Browse Events
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default CompletedEvents;
