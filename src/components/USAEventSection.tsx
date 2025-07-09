
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Calendar, Clock, Star, Eye } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import USALocationsModal from "./USALocationsModal";
import WaitlistModal from "./WaitlistModal";

const USAEventSection = () => {
  const { user } = useAuth();
  const [showLocations, setShowLocations] = useState(false);
  const [showWaitlist, setShowWaitlist] = useState(false);

  return (
    <>
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <Badge className="mb-4 bg-orange-900/30 text-orange-300 border-orange-700">
                Planning Phase
              </Badge>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                USA Paranormal Road Trip
              </h2>
              <p className="text-xl text-muted-foreground">
                A spine-chilling journey through America's most haunted locations
              </p>
            </div>

            <Card className="bg-card border-border animate-fade-in-up animate-delay-200">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <CardTitle className="text-2xl text-foreground">USA Paranormal Road Trip</CardTitle>
                  <Badge className="bg-orange-900/30 text-orange-300 border-orange-700">Planning</Badge>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>Multiple East Coast Locations</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>Late 2026</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>14 days</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    <span>Small group experience</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="prose prose-invert max-w-none">
                  <p className="text-muted-foreground">
                    From the Salem Witch Trials to the ghostly halls of Eastern State Penitentiary, 
                    this epic road trip will take you through the most paranormally active locations 
                    on America's East Coast. Each location has been carefully selected for its rich 
                    history of supernatural activity.
                  </p>
                </div>

                <div className="bg-muted/20 p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-3">Planned Investigations Include:</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Eastern State Penitentiary, Philadelphia</li>
                    <li>• Salem Witch Museum and Historic Sites</li>
                    <li>• Gettysburg Battlefield after-hours access</li>
                    <li>• The Stanley Hotel, Colorado (The Shining)</li>
                    <li>• Waverly Hills Sanatorium, Kentucky</li>
                    <li>• Plus 3-4 additional surprise locations</li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    onClick={() => setShowLocations(true)}
                    variant="outline" 
                    className="flex-1 border-[#403514] text-[#403514] hover:bg-[#403514] hover:text-white transition-colors"
                    size="lg"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Locations
                  </Button>
                  <Button 
                    onClick={() => setShowWaitlist(true)}
                    className="flex-1 bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008] transition-colors"
                    size="lg"
                  >
                    <Star className="w-4 h-4 mr-2" />
                    Join Waitlist
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <USALocationsModal 
        isOpen={showLocations} 
        onClose={() => setShowLocations(false)} 
      />
      
      <WaitlistModal 
        isOpen={showWaitlist} 
        onClose={() => setShowWaitlist(false)}
        eventName="USA Paranormal Road Trip"
      />
    </>
  );
};

export default USAEventSection;
