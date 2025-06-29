
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, Clock } from "lucide-react";

const TasmaniaEventSection = () => {
  return (
    <section className="py-16 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Event Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#403514]/10 dark:bg-[#403514]/20 px-4 py-2 rounded-full mb-4">
            <MapPin className="w-4 h-4 text-[#403514]" />
            <span className="text-sm font-medium text-[#403514]">Tasmania, Australia</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Tasmania Paranormal Getaway
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Join us for an unforgettable journey through Tasmania's most haunted locations. 
            Experience the supernatural in Australia's most mysterious island state.
          </p>
        </div>

        {/* Event Details Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Left Column - Event Info */}
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">Event Highlights</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                  Port Arthur Historic Site night investigation
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                  Willow Court Asylum exploration
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                  Cascades Female Factory ghost tour
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                  Old Hobart Gaol paranormal investigation
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#403514] rounded-full"></div>
                  Professional paranormal equipment provided
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <Calendar className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">Duration</p>
                <p className="text-xs text-muted-foreground">5 Days</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <Users className="w-6 h-6 text-[#403514] mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">Group Size</p>
                <p className="text-xs text-muted-foreground">Max 12</p>
              </div>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <img 
              src="/lovable-uploads/d385394e-cea5-4a7f-bc0a-c0de71204322.png" 
              alt="Tasmania Paranormal Location" 
              className="w-full h-[400px] object-cover rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-black/20 rounded-lg"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-sm font-medium">Port Arthur Historic Site</p>
              <p className="text-xs opacity-80">Tasmania's most haunted location</p>
            </div>
          </div>
        </div>

        {/* Pricing and CTA */}
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <div className="mb-6">
            <p className="text-3xl font-bold text-foreground mb-2">Coming Soon</p>
            <p className="text-muted-foreground">Registration will open in early 2025</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#403514] hover:bg-[#403514]/90 text-white">
              Join Waitlist
            </Button>
            <Button size="lg" variant="outline" className="border-[#403514] text-[#403514] hover:bg-[#403514] hover:text-white">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TasmaniaEventSection;
