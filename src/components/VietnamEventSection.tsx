
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import VietnamLearnMoreModal from "./VietnamLearnMoreModal";
import WaitlistModal from "./WaitlistModal";

const VietnamEventSection = () => {
  const { user } = useAuth();
  const [showLearnMore, setShowLearnMore] = useState(false);
  const [showWaitlist, setShowWaitlist] = useState(false);

  return (
    <>
      <section className="py-16 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          {/* Event Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#403514]/10 dark:bg-[#403514]/20 px-4 py-2 rounded-full mb-4">
              <MapPin className="w-4 h-4 text-[#403514]" />
              <span className="text-sm font-medium text-[#403514]">Vietnam</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Vietnam Battlefield Tour
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore the haunted battlefields and tunnels of Vietnam's most historic locations including the infamous Cu Chi Tunnels.
            </p>
          </div>

          {/* Event Details Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Left Column - Single Image */}
            <div className="relative order-2 md:order-1">
              <img 
                src="/lovable-uploads/4572189f-dcfb-4b46-96f5-505f831379e9.png" 
                alt="Vietnam Battlefield Tour - Cu Chi Tunnels" 
                className="w-full h-[400px] object-cover rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-black/20 rounded-lg pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 text-white pointer-events-none">
                <p className="text-sm font-medium">Cu Chi Tunnels</p>
                <p className="text-xs opacity-80">Vietnam's most haunted battlefield</p>
              </div>
            </div>

            {/* Right Column - Event Info */}
            <div className="space-y-6 order-1 md:order-2">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Event Highlights</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                    Guided paranormal investigations at Cu Chi Tunnels
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                    Overnight stays at historically significant locations
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                    Professional paranormal investigation equipment
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                    Cultural tours and historical context
                  </li>
                  <li className="flex items-center gap-2">
                    <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                    Traditional Vietnamese meals and accommodation
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card border border-border rounded-lg p-4 text-center">
                  <Calendar className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Date</p>
                  <p className="text-xs text-muted-foreground">April 2026</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4 text-center">
                  <Clock className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Duration</p>
                  <p className="text-xs text-muted-foreground">7 Days</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing and CTA */}
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <div className="mb-6">
              <Badge variant="eoi" className="mb-4">
                Expression of Interest
              </Badge>
              <p className="text-3xl font-bold text-foreground mb-2">Limited to 12 participants</p>
              <p className="text-muted-foreground">Journey through Vietnam's most haunted historical sites</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008] transition-colors"
                onClick={() => setShowWaitlist(true)}
              >
                Join Waitlist
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-[#403514] text-[#403514] hover:bg-[#403514] hover:text-white transition-colors"
                onClick={() => setShowLearnMore(true)}
              >
                Learn More
              </Button>
            </div>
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
