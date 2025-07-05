import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Moon, ArrowRight } from "lucide-react";
import WaitlistModal from "./WaitlistModal";
import VietnamLearnMoreModal from "./VietnamLearnMoreModal";

const VietnamEventSection = () => {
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
            Explore the battlefields of Vietnam on a reflective and powerful journey through history.
          </p>
        </div>

        {/* Event Details Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Left Column - Single Image */}
          <div className="relative order-2 md:order-1">
            <img 
              src="/lovable-uploads/2ab46ed2-3be4-4c45-8383-9904d56f7405.png" 
              alt="Vietnam Battlefield Tour - Historical Site" 
              className="w-full h-[400px] object-cover rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-black/20 rounded-lg pointer-events-none"></div>
            <div className="absolute bottom-4 left-4 text-white pointer-events-none">
              <p className="text-sm font-medium">Vietnam Historical Site</p>
              <p className="text-xs opacity-80">Powerful journey through history</p>
            </div>
          </div>

          {/* Right Column - Event Info */}
          <div className="space-y-6 order-1 md:order-2">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Event Highlights</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Hoà Lò Prison
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  DMZ (Vietnamese Demilitarized Zone)
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Hoi An
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Long Tan
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Nui Dat
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <Calendar className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">Date</p>
                <p className="text-xs text-muted-foreground">October 2026</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <Moon className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">Duration</p>
                <p className="text-xs text-muted-foreground">13 Nights</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing and CTA */}
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <div className="mb-6">
            <p className="text-3xl font-bold text-foreground mb-2">Planning Phase</p>
            <p className="text-muted-foreground">Detailed itinerary coming in Winter 2025</p>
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
              Learn More
            </Button>
          </div>
        </div>
      </div>

      <WaitlistModal 
        isOpen={showWaitlistModal}
        onClose={() => setShowWaitlistModal(false)}
        eventName="Vietnam Battlefield Tour"
      />
      
      <VietnamLearnMoreModal 
        isOpen={showLearnMoreModal}
        onClose={() => setShowLearnMoreModal(false)}
      />
    </section>
  );
};

export default VietnamEventSection;