
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users } from "lucide-react";

const USAEventSection = () => {
  return (
    <section className="py-16 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        {/* Event Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#403514]/10 dark:bg-[#403514]/20 px-4 py-2 rounded-full mb-4">
            <MapPin className="w-4 h-4 text-[#403514]" />
            <span className="text-sm font-medium text-[#403514]">United States</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            American Haunted History Tour
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore America's most legendary haunted locations on this spine-chilling journey 
            through the country's darkest paranormal hotspots.
          </p>
        </div>

        {/* Event Details Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Left Column - Image */}
          <div className="relative order-2 md:order-1">
            <img 
              src="/lovable-uploads/8eb07609-de9a-4995-ba0f-7abd0f77a8a9.png" 
              alt="American Haunted Location" 
              className="w-full h-[400px] object-cover rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-black/20 rounded-lg"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-sm font-medium">Eastern State Penitentiary</p>
              <p className="text-xs opacity-80">Philadelphia's most haunted prison</p>
            </div>
          </div>

          {/* Right Column - Event Info */}
          <div className="space-y-6 order-1 md:order-2">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Tour Destinations</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                  Eastern State Penitentiary, Philadelphia
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                  Gettysburg Battlefield, Pennsylvania
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                  Waverly Hills Sanatorium, Kentucky
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                  The Stanley Hotel, Colorado
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                  Alcatraz Island, San Francisco
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <Calendar className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">Duration</p>
                <p className="text-xs text-muted-foreground">10 Days</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <Users className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">Group Size</p>
                <p className="text-xs text-muted-foreground">Max 15</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing and CTA */}
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <div className="mb-6">
            <p className="text-3xl font-bold text-foreground mb-2">Planning Phase</p>
            <p className="text-muted-foreground">Detailed itinerary coming in 2025</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#403514] hover:bg-[#403514]/90 text-white">
              Express Interest
            </Button>
            <Button size="lg" variant="outline" className="border-[#403514] text-[#403514] hover:bg-[#403514] hover:text-white">
              View Locations
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default USAEventSection;
