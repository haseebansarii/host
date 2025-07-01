
import { Button } from "@/components/ui/button";
import MembershipModal from "@/components/MembershipModal";
import { Construction, Ghost } from "lucide-react";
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
        
        {/* Button centered below heading */}
        <div className="relative z-20 animate-fade-in-up animate-delay-400 mb-16">
          <Button 
            size="lg" 
            className="bg-[#403514] hover:bg-[#403514]/90 text-white font-normal text-lg px-8 py-6 hover:scale-105 transition-transform duration-300 border border-[#403514]" 
            onClick={() => setShowMembershipModal(true)}
          >
            Join Our Community
          </Button>
        </div>
        
        {/* Fun Construction Notice */}
        <div className="relative z-20 animate-fade-in-up animate-delay-600 mb-32">
          <div className="flex items-center justify-center bg-[#700000] px-8 py-4 rounded-lg shadow-lg max-w-2xl mx-auto">
            <Ghost className="w-6 h-6 mr-3 text-white animate-pulse" />
            <p className="text-lg font-medium text-white text-center">
              Website under construction — even the ghosts are working overtime to make it better than ever!
            </p>
            <Construction className="w-6 h-6 ml-3 text-white" />
          </div>
        </div>
      </section>

      <MembershipModal isOpen={showMembershipModal} onClose={() => setShowMembershipModal(false)} />
    </>
  );
};

export default HeroSection;
