import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";
import { ArrowLeft, Bell, Calendar, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useIsMobile } from "@/hooks/use-mobile";

const EventUpdates = () => {
  const { profile } = useAuth();
  const isMobile = useIsMobile();

  // Mock event updates data
  const eventUpdates = [
    {
      id: 1,
      title: "Weather Update - Tasmania Tour",
      content: "Great news! The weather forecast for our Tasmania Paranormal Getaway looks perfect. Clear skies expected for all investigation nights. Don't forget to bring warm clothing for the evening sessions.",
      eventTitle: "Tasmania Paranormal Getaway",
      date: "5 January, 2026",
      time: "2:30 PM",
      isNew: true,
      type: "weather"
    },
    {
      id: 2,
      title: "New Location Added - Port Arthur",
      content: "We've added an exclusive after-hours investigation at Port Arthur Historic Site to your itinerary. This will be on Day 2 of your tour. Please ensure you have comfortable walking shoes.",
      eventTitle: "Tasmania Paranormal Getaway",
      date: "28 December, 2025",
      time: "4:15 PM",
      isNew: false,
      type: "itinerary"
    },
    {
      id: 3,
      title: "Equipment Upgrade Notice",
      content: "All participants will now have access to our new thermal imaging cameras during investigations. No additional cost - we're excited to enhance your paranormal experience!",
      eventTitle: "USA Paranormal Road Trip",
      date: "20 December, 2025",
      time: "11:00 AM",
      isNew: false,
      type: "equipment"
    }
  ];

  const getUpdateIcon = (type: string) => {
    switch (type) {
      case 'weather':
        return <Clock className="w-5 h-5 text-blue-500" />;
      case 'itinerary':
        return <Calendar className="w-5 h-5 text-green-500" />;
      case 'equipment':
        return <Bell className="w-5 h-5 text-purple-500" />;
      default:
        return <Bell className="w-5 h-5 text-primary" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'weather':
        return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
      case 'itinerary':
        return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'equipment':
        return 'bg-purple-500/20 text-purple-500 border-purple-500/30';
      default:
        return 'bg-primary/20 text-primary border-primary/30';
    }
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
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Event Updates</h1>
                <p className="text-muted-foreground">Stay informed about changes and updates to your events</p>
              </div>
            </div>

            {/* Updates List */}
            <div className="space-y-6">
              {eventUpdates.map((update) => (
                <Card key={update.id} className="bg-card border-border animate-fade-in-up hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="flex-shrink-0 mt-1">
                          {getUpdateIcon(update.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <CardTitle className="text-lg text-foreground">{update.title}</CardTitle>
                            {update.isNew && (
                              <Badge variant="secondary" className="bg-red-500/20 text-red-500 border-red-500/30">
                                New!
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                            <span>{update.eventTitle}</span>
                            <span>•</span>
                            <span>{update.date} at {update.time}</span>
                          </div>
                          <Badge className={`text-xs ${getTypeColor(update.type)} border`}>
                            {update.type.charAt(0).toUpperCase() + update.type.slice(1)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{update.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* No Updates State */}
            {eventUpdates.length === 0 && (
              <Card className="bg-card border-border text-center py-12">
                <CardContent>
                  <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No Updates Yet</h3>
                  <p className="text-muted-foreground">You'll see event updates and announcements here when they're available.</p>
                </CardContent>
              </Card>
            )}

            {/* Information Card */}
            <Card className="bg-muted/20 border-muted/40 mt-8">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <Bell className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Stay Updated</h4>
                    <p className="text-sm text-muted-foreground">
                      We'll notify you of any important changes to your events. Updates may include schedule changes, 
                      weather alerts, itinerary modifications, or special announcements.
                    </p>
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

export default EventUpdates;