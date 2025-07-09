
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, ArrowRight, Eye } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import USALocationsModal from "./USALocationsModal";
import WaitlistModal from "./WaitlistModal";

const USAEventSection = () => {
  const { user } = useAuth();
  const [showLocations, setShowLocations] = useState(false);
  const [showWaitlist, setShowWaitlist] = useState(false);

  return (
    <>
      <section className="py-16 px-6 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          {/* Event Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#403514]/10 dark:bg-[#403514]/20 px-4 py-2 rounded-full mb-4">
              <MapPin className="w-4 h-4 text-[#403514]" />
              <span className="text-sm font-medium text-[#403514]">USA</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              USA Paranormal Road Trip
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore America's most legendary haunted destinations on this journey through the country's darkest paranormal hotspots.
            </p>
          </div>

          {/* Event Details Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Left Column - Single Image */}
            <div className="relative order-2 md:order-1">
              <img 
                src="/lovable-uploads/8c260756-2107-41bf-8598-05e71616272f.png" 
                alt="USA Paranormal Road Trip - Alcatraz Prison" 
                className="w-full h-[400px] object-cover rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-black/20 rounded-lg pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 text-white pointer-events-none">
                <p className="text-sm font-medium">Alcatraz Prison</p>
                <p className="text-xs opacity-80">San Francisco's most haunted prison</p>
              </div>
            </div>

            {/* Right Column - Event Info */}
            <div className="space-y-6 order-1 md:order-2">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">Tour Destinations</h3>
                <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  USS Hornet (Overnight)
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Old Washoe Club, Virginia City (Overnight)
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Mizpah Hotel, Tonopah (2 nights)
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Goldfield High School
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Alcatraz Prison, San Francisco
                </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card border border-border rounded-lg p-4 text-center">
                  <Calendar className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Date</p>
                  <p className="text-xs text-muted-foreground">6th November, 2026</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4 text-center">
                  <Clock className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Duration</p>
                  <p className="text-xs text-muted-foreground">12 Nights</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing and CTA */}
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <div className="mb-6">
              <Badge className="mb-4 bg-[#403514]/30 text-[#E7B008] border-[#403514]">
                Planning Phase
              </Badge>
              <p className="text-3xl font-bold text-foreground mb-2">Planning Phase</p>
              <p className="text-muted-foreground">Detailed itinerary coming in Winter 2025</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008] transition-colors h-9 px-8"
                onClick={() => setShowWaitlist(true)}
              >
                Join Waitlist
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-[#403514] text-[#403514] hover:bg-[#403514] hover:text-white transition-colors h-9 px-8"
                onClick={() => setShowLocations(true)}
              >
                <span>View Locations</span>
                <ArrowRight className="w-4 h-4 ml-2 text-white" />
              </Button>
            </div>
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
