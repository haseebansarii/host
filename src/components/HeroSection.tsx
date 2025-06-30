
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
      
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
        {/* Subtle mist effect behind all content */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              background: 'radial-gradient(ellipse at 30% 40%, rgba(231, 176, 8, 0.3) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(231, 176, 8, 0.2) 0%, transparent 50%), radial-gradient(ellipse at 20% 80%, rgba(231, 176, 8, 0.25) 0%, transparent 55%), radial-gradient(ellipse at 90% 70%, rgba(231, 176, 8, 0.15) 0%, transparent 45%)',
              animation: 'gentleMist 20s ease-in-out infinite'
            }}
          />
        </div>

        {/* Full-width banner with content positioned higher */}
        <div className="absolute inset-0 flex items-center justify-center z-10" style={{ marginTop: '-120px' }}>
          <div 
            style={{ backgroundColor: '#403514' }} 
            className="w-screen h-[200px] flex items-center justify-center relative overflow-hidden"
          >
            <div className="max-w-4xl mx-auto text-center relative z-10 px-4">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-4 animate-fade-in-up" style={{
                color: '#E7B008'
              }}>
                Paranormal Holiday
              </h1>
              <p style={{
                color: '#E7B008'
              }} className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed animate-fade-in-up animate-delay-200">
                Your invited on an unforgettable adventure, where you can experience the thrill of the unknown and explore the unexplained in historical destinations. Our custom travel events are meticulously designed to offer a unique and immersive experience.
              </p>
            </div>
          </div>
        </div>

        {/* Button positioned below the banner with proper spacing */}
        <div className="relative z-20 mt-[140px] space-y-4 animate-fade-in-up animate-delay-400">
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
