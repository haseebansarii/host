
import { Button } from "@/components/ui/button";
import MembershipModal from "@/components/MembershipModal";
import ConstructionBanner from "@/components/ConstructionBanner";
import { useState } from "react";

const HeroSection = () => {
  const [showMembershipModal, setShowMembershipModal] = useState(false);

  return (
    <>
      {/* Construction Banner with new styling */}
      <section className="w-full px-6 py-4" style={{
        backgroundColor: '#371E1E'
      }}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-2">
            <h2 className="text-lg font-semibold" style={{
              color: '#BA1F1F'
            }}>Website Under Construction</h2>
          </div>
          <p style={{
            color: '#BA1F1F'
          }}>
            We're working on an exciting new version of our site. Check back soon for updates!
          </p>
        </div>
      </section>
      
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background hero-fog">
        {/* Main heading */}
        <div className="relative z-20 text-center mb-8 animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground tracking-wide font-bold px-4">
            Paranormal Holiday
          </h1>
        </div>
        
        {/* Button positioned in center */}
        <div className="relative z-20 space-y-4 animate-fade-in-up animate-delay-400">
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
