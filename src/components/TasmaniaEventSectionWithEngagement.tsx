
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Moon, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import WaitlistModal from "./WaitlistModal";
import LearnMoreModal from "./LearnMoreModal";

const TasmaniaEventSectionWithEngagement = () => {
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
    <section className="py-16 px-6 bg-background">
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
              <span className="text-sm font-medium text-[#403514]">Tasmania, Australia</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Tasmania Paranormal Getaway
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">Dive deep into Tasmania's historic and haunted past with overnight stays and investigations at some of Australia's most notorious paranormal locations.</p>
          </div>

          {/* Event Details Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Left Column - Single Image */}
            <div className="relative order-2 md:order-1">
              <img 
                src="/lovable-uploads/dc6830c2-673d-44ae-babf-9420c6ef35f3.png" 
                alt="Tasmania Paranormal Getaway - Port Arthur Historic Site" 
                className="w-full h-[400px] object-cover rounded-lg shadow-lg"
                style={{ imageRendering: 'auto' }}
              />
              <div className="absolute inset-0 bg-black/20 rounded-lg pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 text-white pointer-events-none text-left">
                <p className="text-sm font-medium">Port Arthur Historic Site</p>
                <p className="text-xs opacity-80">Tasmania's most haunted location</p>
              </div>
            </div>

            {/* Right Column - Event Info */}
            <div className="space-y-6 order-1 md:order-2">
              <div className="bg-muted/20 border border-border rounded-lg p-6">
                <h3 className="text-xl font-semibold text-foreground mb-4 text-left">Event Highlights</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                    Port Arthur Historic Site Ghost Tour
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                    Willow Court Asylum Investigation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                    Richmond Gaol Exploration
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                    Hobart Penitentiary Investigation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                    Celebration Group Dinner
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/20 border border-border rounded-lg p-4 text-center">
                  <Calendar className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Date</p>
                  <p className="text-xs text-muted-foreground">{formatDate("2026-02-12")}</p>
                </div>
                <div className="bg-muted/20 border border-border rounded-lg p-4 text-center">
                  <Moon className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                  <p className="text-sm font-medium text-foreground">Duration</p>
                  <p className="text-xs text-muted-foreground">4 Nights</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing and CTA */}
          <div className="bg-muted/20 border border-border rounded-lg p-8 text-center mb-16">
            <div className="mb-6">
              <p className="text-3xl font-bold text-foreground mb-2">Coming Soon</p>
              <p className="text-muted-foreground">Detailed itinerary and booking will open soon.</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-[#403514] hover:bg-[#403514]/90 text-white" 
                onClick={() => setShowWaitlistModal(true)}
              >
                Join Waitlist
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
        </Card>
      </div>

      <WaitlistModal 
        isOpen={showWaitlistModal} 
        onClose={() => setShowWaitlistModal(false)} 
        eventName="Tasmania Paranormal Getaway" 
      />
      <LearnMoreModal 
        isOpen={showLearnMoreModal} 
        onClose={() => setShowLearnMoreModal(false)} 
        eventType="tasmania" 
      />
    </section>
  );
};

export default TasmaniaEventSectionWithEngagement;
