
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Calendar, Clock, Star } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import VietnamLearnMoreModal from "./VietnamLearnMoreModal";
import WaitlistModal from "./WaitlistModal";

const VietnamEventSection = () => {
  const { user } = useAuth();
  const [showLearnMore, setShowLearnMore] = useState(false);
  const [showWaitlist, setShowWaitlist] = useState(false);

  return (
    <>
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <Badge variant="eoi" className="mb-4">
                Expression of Interest
              </Badge>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Vietnam Battlefield Tour
              </h2>
              <p className="text-xl text-muted-foreground">
                Explore the haunted battlefields and tunnels of Vietnam's most historic locations
              </p>
            </div>

            <Card className="bg-card border-border animate-fade-in-up animate-delay-200">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <CardTitle className="text-2xl text-foreground">Vietnam Paranormal Experience</CardTitle>
                  <Badge variant="eoi">EOI Open</Badge>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>Cu Chi Tunnels, Ho Chi Minh City</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>April 2026</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>7 days, 6 nights</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    <span>Limited to 12 participants</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="prose prose-invert max-w-none">
                  <p className="text-muted-foreground">
                    Journey through Vietnam's most haunted historical sites, including the infamous Cu Chi Tunnels 
                    where countless souls lost their lives during the Vietnam War. Experience overnight investigations 
                    in locations where the veil between worlds is thinnest.
                  </p>
                </div>

                <div className="bg-muted/20 p-6 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-3">What's Included:</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Guided paranormal investigations at Cu Chi Tunnels</li>
                    <li>• Overnight stays at historically significant locations</li>
                    <li>• Professional paranormal investigation equipment</li>
                    <li>• Cultural tours and historical context</li>
                    <li>• Traditional Vietnamese meals and accommodation</li>
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    onClick={() => setShowLearnMore(true)}
                    variant="outline" 
                    className="flex-1 border-[#403514] text-[#403514] hover:bg-[#403514] hover:text-white transition-colors"
                    size="lg"
                  >
                    Learn More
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

      <VietnamLearnMoreModal 
        isOpen={showLearnMore} 
        onClose={() => setShowLearnMore(false)} 
      />
      
      <WaitlistModal 
        isOpen={showWaitlist} 
        onClose={() => setShowWaitlist(false)}
        eventName="Vietnam Battlefield Tour"
      />
    </>
  );
};

export default VietnamEventSection;
