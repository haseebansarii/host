import { Button } from "@/components/ui/button";
import MembershipModal from "@/components/MembershipModal";
import { useState } from "react";
const HeroSection = () => {
  const [showMembershipModal, setShowMembershipModal] = useState(false);
  return <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-matt-black via-charcoal/80 to-matt-black">
        {/* Subtle shimmer effect */}
        <div className="absolute inset-0 opacity-10 bg-black/30">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#403514]/20 to-transparent animate-shimmer"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 text-ivory animate-fade-in-up md:text-7xl">
            Paranormal Holiday
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-ivory/90 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animate-delay-200">Your invited on an unforgettable adventure, where you can experience the thrill of the unknown and explore the unexplained in historical destinations. Our custom travel events are meticulously designed to offer a unique and immersive experience.</p>
          <div className="space-y-4 animate-fade-in-up animate-delay-400">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 hover:scale-105 transition-transform duration-300" onClick={() => setShowMembershipModal(true)}>
              Join Our Community
            </Button>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-[#403514]/30 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-ivory/20 rounded-full animate-float animate-delay-200"></div>
        <div className="absolute bottom-32 left-20 w-3 h-3 bg-[#403514]/40 rounded-full animate-float animate-delay-400"></div>
        <div className="absolute bottom-20 right-10 w-5 h-5 bg-ivory/15 rounded-full animate-float animate-delay-600"></div>
      </section>

      <MembershipModal isOpen={showMembershipModal} onClose={() => setShowMembershipModal(false)} />
    </>;
};
export default HeroSection;