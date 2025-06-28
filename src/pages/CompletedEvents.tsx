
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, ArrowLeft, ExternalLink, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const CompletedEvents = () => {
  const { profile, user } = useAuth();
  const isMobile = useIsMobile();
  const { toast } = useToast();
  const [shareContent, setShareContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock data for completed events
  const completedEvents = [
    {
      id: 1,
      title: "Ghost Hunt Experience - Melbourne",
      date: "15th October 2024",
      location: "Old Melbourne Gaol",
      status: "Completed",
      summary: "An incredible night exploring the haunted corridors of Australia's most notorious prison.",
      itinerary: [
        { day: 1, date: "15th October 2024", activities: ["6:00 PM - Check-in and briefing", "7:00 PM - Equipment setup", "8:00 PM - Ghost hunt begins", "11:00 PM - Wrap-up session"] }
      ]
    },
    {
      id: 2,
      title: "Paranormal Investigation - Sydney",
      date: "22nd September 2024", 
      location: "Quarantine Station",
      status: "Completed",
      summary: "Uncovered mysterious activities in the historic quarantine facilities.",
      itinerary: [
        { day: 1, date: "22nd September 2024", activities: ["5:30 PM - Meet at ferry terminal", "6:30 PM - Arrive at Quarantine Station", "7:00 PM - Historical tour", "9:00 PM - Paranormal investigation", "11:30 PM - Return ferry"] }
      ]
    }
  ];

  const handleShareExperience = async (eventId: number) => {
    if (!user || !shareContent.trim()) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('experience_shares')
        .insert({
          user_id: user.id,
          event_id: eventId.toString(),
          content: shareContent.trim(),
        });

      if (error) throw error;

      setShareContent('');
      toast({
        title: "Experience shared!",
        description: "Your experience has been shared successfully.",
      });
    } catch (error) {
      console.error('Error sharing experience:', error);
      toast({
        title: "Error",
        description: "Failed to share experience. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="flex items-center">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              View Itinerary
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>{event.title} - Itinerary</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              {event.itinerary.map((day, index) => (
                                <div key={index} className="border border-border rounded-lg p-4">
                                  <h3 className="font-semibold text-foreground mb-2">Day {day.day} - {day.date}</h3>
                                  <ul className="space-y-2">
                                    {day.activities.map((activity, actIndex) => (
                                      <li key={actIndex} className="text-muted-foreground text-sm flex items-start">
                                        <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                        {activity}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="text-primary flex items-center">
                              <Share2 className="w-4 h-4 mr-2" />
                              Share Experience
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Share Your Experience</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <Textarea
                                placeholder="Tell others about your paranormal adventure..."
                                value={shareContent}
                                onChange={(e) => setShareContent(e.target.value)}
                                className="min-h-[120px]"
                              />
                              <div className="flex justify-end space-x-2">
                                <Button
                                  onClick={() => handleShareExperience(event.id)}
                                  disabled={!shareContent.trim() || isSubmitting}
                                >
                                  {isSubmitting ? 'Sharing...' : 'Share Experience'}
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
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
