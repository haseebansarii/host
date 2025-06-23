
import { Button } from "@/components/ui/button";
import { MembershipModal } from "@/components/MembershipModal";
import { useState } from "react";

const HeroSection = () => {
  const [showMembershipModal, setShowMembershipModal] = useState(false);

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-matt-black via-charcoal/80 to-matt-black">
        {/* Background Image with overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/lovable-uploads/65276865-9bdf-4c95-83f9-909bbcea53cb.png')",
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        {/* Subtle shimmer effect */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#E7B008]/10 to-transparent animate-shimmer"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-ivory animate-fade-in-up">
            Paranormal Holiday
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-ivory/90 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animate-delay-200">
            Embark on spine-tingling adventures through the world's most haunted destinations
          </p>
          <div className="space-y-4 animate-fade-in-up animate-delay-400">
            <Button 
              size="lg" 
              className="bg-[#E7B008] hover:bg-[#E7B008]/90 text-black font-bold text-lg px-8 py-6 hover:scale-105 transition-transform duration-300"
              onClick={() => setShowMembershipModal(true)}
            >
              Join Our Community
            </Button>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-[#E7B008]/30 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-ivory/20 rounded-full animate-float animate-delay-200"></div>
        <div className="absolute bottom-32 left-20 w-3 h-3 bg-[#E7B008]/40 rounded-full animate-float animate-delay-400"></div>
        <div className="absolute bottom-20 right-10 w-5 h-5 bg-ivory/15 rounded-full animate-float animate-delay-600"></div>
      </section>

      <MembershipModal 
        isOpen={showMembershipModal} 
        onClose={() => setShowMembershipModal(false)} 
      />
    </>
  );
};

export default HeroSection;
