
import { Button } from "@/components/ui/button";
import MembershipModal from "@/components/MembershipModal";
import { Ghost } from "lucide-react";
import { useState } from "react";

const HeroSection = () => {
  const [showMembershipModal, setShowMembershipModal] = useState(false);

  return (
    <>
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background hero-fog">
        {/* Construction Notice - moved higher and updated punctuation */}
        <div className="relative z-20 text-center mb-12 animate-fade-in-up">
          <div className="flex items-center justify-center mb-2">
            <Ghost className="w-6 h-6 mr-3" style={{ color: '#BA1F1F' }} />
            <p className="text-lg font-medium" style={{ color: '#BA1F1F' }}>
              Website under construction, check back soon for updates!
            </p>
          </div>
          <p className="text-base text-muted-foreground">
            Even the ghosts are helping us rebuild, expect spooky good updates soon!
          </p>
        </div>
        
        {/* Main heading */}
        <div className="relative z-20 text-center mb-8 animate-fade-in-up animate-delay-200">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground tracking-wide font-bold px-4 xl:text-7xl">
            Paranormal Holiday
          </h1>
        </div>
        
        {/* Button positioned in center */}
        <div className="relative z-20 animate-fade-in-up animate-delay-400">
          <Button 
            size="lg" 
            className="bg-[#403514] hover:bg-[#403514]/90 text-white font-normal text-lg px-8 py-6 hover:scale-105 transition-transform duration-300 border border-[#403514]" 
            onClick={() => setShowMembershipModal(true)}
          >
            Join Our Community
          </Button>
        </div>
      </section>

      <MembershipModal isOpen={showMembershipModal} onClose={() => setShowMembershipModal(false)} />
    </>
  );
};

export default HeroSection;
