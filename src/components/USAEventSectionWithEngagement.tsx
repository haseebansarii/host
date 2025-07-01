
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Moon, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import WaitlistModal from "./WaitlistModal";
import LearnMoreModal from "./LearnMoreModal";

const USAEventSectionWithEngagement = () => {
  const [showWaitlistModal, setShowWaitlistModal] = useState(false);
  const [showLearnMoreModal, setShowLearnMoreModal] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                   day === 2 || day === 22 ? 'nd' : 
                   day === 3 || day === 23 ? 'rd' : 'th';
    const month = date.toLocaleString('en-AU', { month: 'long' });
    const year = date.getFullYear();
    return `${day}${suffix} ${month}, ${year}`;
  };

  return (
    <section className="py-16 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <Card className="bg-card border-border rounded-lg p-8 relative">
          {/* Community Engagement in bottom-left corner */}
          <div className="absolute bottom-4 left-4 flex items-center text-muted-foreground">
            <Heart className="w-4 h-4 mr-2 text-red-500" />
            <span className="text-sm font-medium">Community Engagement</span>
          </div>

          {/* Event Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-[#403514]/10 dark:bg-[#403514]/20 px-4 py-2 rounded-full mb-4">
              <MapPin className="w-4 h-4 text-[#403514]" />
              <span className="text-sm font-medium text-[#403514]">United States</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">American Paranormal Road Trip</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore America's most legendary haunted destinations on this journey through the country's darkest paranormal hotspots.
            </p>
          </div>

          {/* Event Details Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Left Column - Single Image */}
            <div className="relative order-2 md:order-1">
              <img 
                src="/lovable-uploads/8eb07609-de9a-4995-ba0f-7abd0f77a8a9.png" 
                alt="American Haunted Road Trip - Alcatraz Prison" 
                className="w-full h-[400px] object-cover rounded-lg shadow-lg" 
              />
              <div className="absolute inset-0 bg-black/20 rounded-lg pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 text-white pointer-events-none text-left">
                <p className="text-sm font-medium">Alcatraz Prison</p>
                <p className="text-xs opacity-80">San Francisco's most haunted prison</p>
              </div>
            </div>

            {/* Right Column - Event Info */}
            <div className="space-y-6 order-1 md:order-2">
              <div className="bg-muted/20 border border-border rounded-lg p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4 text-left">Tour Destinations</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                    USS Hornet (Overnight)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                    Old Washoe Club, Virginia City (Overnight)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                    Mizpah Hotel, Tonopah (2 nights)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                    Goldfield High School
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                    Alcatraz Prison, San Francisco
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/20 border border-border rounded-lg p-4 text-center">
                  <Calendar className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Date</p>
                  <p className="text-xs text-muted-foreground">{formatDate("2026-11-06")}</p>
                </div>
                <div className="bg-muted/20 border border-border rounded-lg p-4 text-center">
                  <Moon className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Duration</p>
                  <p className="text-xs text-muted-foreground">12 Nights</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing and CTA */}
          <div className="bg-muted/20 border border-border rounded-lg p-8 text-center mb-16">
            <div className="mb-6">
              <p className="text-3xl font-bold text-foreground mb-2">Planning Phase</p>
              <p className="text-muted-foreground">Detailed itinerary coming in Winter 2025.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-[#403514] hover:bg-[#403514]/90 text-white" 
                onClick={() => setShowWaitlistModal(true)}
              >
                Express Interest
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-[#403514] text-[#403514] hover:bg-[#403514] hover:text-white" 
                onClick={() => setShowLearnMoreModal(true)}
              >
                View Locations
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <WaitlistModal 
        isOpen={showWaitlistModal} 
        onClose={() => setShowWaitlistModal(false)} 
        eventName="American Haunted Road Trip" 
      />
      <LearnMoreModal 
        isOpen={showLearnMoreModal} 
        onClose={() => setShowLearnMoreModal(false)} 
        eventType="usa" 
      />
    </section>
  );
};

export default USAEventSectionWithEngagement;
