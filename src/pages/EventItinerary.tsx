
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";

const EventItinerary = () => {
  const { eventId } = useParams();
  const isMobile = useIsMobile();

  // Mock itinerary data - in real app this would come from database
  const itinerary = {
    title: "Ghost Hunt Experience - Melbourne",
    location: "Old Melbourne Gaol",
    startDate: "15th October 2024",
    endDate: "15th October 2024",
    days: [
      {
        day: 1,
        date: "15th October 2024",
        title: "Melbourne Ghost Hunt",
        activities: [
          {
            time: "6:00 PM",
            title: "Welcome & Equipment Check",
            description: "Meet the team and receive your ghost hunting equipment including EMF detectors and digital recorders.",
            type: "briefing"
          },
          {
            time: "6:30 PM",
            title: "Historical Tour",
            description: "Guided tour of the Old Melbourne Gaol with stories of its most notorious prisoners.",
            type: "activity"
          },
          {
            time: "8:00 PM",
            title: "Paranormal Investigation",
            description: "Begin the ghost hunt in the most active areas of the prison.",
            type: "investigation"
          },
          {
            time: "10:30 PM",
            title: "Evidence Review",
            description: "Review captured evidence and share experiences with the group.",
            type: "review"
          },
          {
            time: "11:00 PM",
            title: "Event Conclusion",
            description: "Final debrief and departure.",
            type: "conclusion"
          }
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {!isMobile && <VerticalSidebar />}
      <div className={`${!isMobile ? 'md:ml-16' : ''} flex flex-col flex-1`}>
        <Navigation />
        
        <div className="flex-1 px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-8">
              <Link to="/completed-events">
                <Button variant="ghost" size="sm" className="mr-4">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Completed Events
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Event Itinerary</h1>
                <p className="text-muted-foreground">Detailed schedule and activities</p>
              </div>
            </div>

            {/* Event Header */}
            <Card className="bg-card border-border mb-8">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">{itinerary.title}</CardTitle>
                <div className="flex items-center space-x-4 text-muted-foreground">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {itinerary.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {itinerary.startDate} - {itinerary.endDate}
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Itinerary Days */}
            {itinerary.days.map((day) => (
              <Card key={day.day} className="bg-card border-border mb-6">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">
                    Day {day.day}: {day.title}
                  </CardTitle>
                  <p className="text-muted-foreground">{day.date}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {day.activities.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-muted/20">
                        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 flex-shrink-0">
                          <Clock className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="font-semibold text-primary">{activity.time}</span>
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              activity.type === 'investigation' ? 'bg-red-500/20 text-red-500' :
                              activity.type === 'activity' ? 'bg-blue-500/20 text-blue-500' :
                              activity.type === 'briefing' ? 'bg-green-500/20 text-green-500' :
                              'bg-muted/50 text-muted-foreground'
                            }`}>
                              {activity.type}
                            </span>
                          </div>
                          <h4 className="font-semibold text-foreground mb-1">{activity.title}</h4>
                          <p className="text-muted-foreground text-sm">{activity.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default EventItinerary;
