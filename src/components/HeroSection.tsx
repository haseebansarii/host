
import { Button } from "@/components/ui/button";
import MembershipModal from "@/components/MembershipModal";
import { Construction } from "lucide-react";
import { useState } from "react";

const HeroSection = () => {
  const [showMembershipModal, setShowMembershipModal] = useState(false);

  return (
    <>
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background hero-fog">
        {/* Main heading */}
        <div className="relative z-20 text-center mb-8 animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground tracking-wide font-bold px-4 xl:text-7xl">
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
          
          {/* Construction Notice */}
          <div className="flex items-center justify-center mt-4">
            <Construction className="w-5 h-5 mr-2" style={{ color: '#BA1F1F' }} />
            <p className="text-sm" style={{ color: '#BA1F1F' }}>
              Website Under Construction - Check back soon for updates!
            </p>
          </div>
        </div>
      </section>

      <MembershipModal isOpen={showMembershipModal} onClose={() => setShowMembershipModal(false)} />
    </>
  );
};

export default HeroSection;
