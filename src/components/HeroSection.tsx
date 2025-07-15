import { Button } from "@/components/ui/button";
import MembershipModal from "@/components/MembershipModal";
import ConstructionBanner from "@/components/ConstructionBanner";
import AuthTabs from "@/components/AuthTabs";
import { Users, Ghost, Construction } from "lucide-react";
import { useState } from "react";
const HeroSection = () => {
  const [showMembershipModal, setShowMembershipModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  return <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
        {/* Construction Banner - positioned above main heading */}
        <div className="absolute top-1/4 left-0 right-0 z-20">
          <section className="w-full px-6 py-4" style={{
            backgroundColor: '#371E1E'
          }}>
            <div className="max-w-6xl mx-auto text-center">
              <div className="flex items-center justify-center mb-2 gap-4">
                <Ghost className="w-6 h-6" style={{
                color: '#BA1F1F'
              }} />
                <h2 className="text-lg font-semibold" style={{
                color: '#BA1F1F'
              }}>Website Under Construction</h2>
                <Construction className="w-6 h-6" style={{
                color: '#BA1F1F'
              }} />
              </div>
              <p style={{
              color: '#BA1F1F'
            }}>
                We're working on an exciting new version of our site. Check back soon for updates!
              </p>
            </div>
          </section>
        </div>
        {/* Content */}
        <div className="relative z-30 text-center px-6 max-w-4xl mx-auto">
          {/* Full-width banner-style heading and subtext */}
          <div className="mb-8">
            <div className="py-[12px] px-[90px] max-w-4xl mx-auto">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 animate-fade-in-up text-black dark:text-white lg:text-6xl">
                Paranormal Holiday
              </h1>
              <p className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed animate-fade-in-up animate-delay-200 text-black dark:text-white">
                You're invited on an unforgettable adventure, where you can experience the thrill of the unknown and explore the unexplained in historical destinations. Our custom travel events are meticulously designed to offer a unique and immersive experience.
              </p>
            </div>
          </div>
          <div className="space-y-4 animate-fade-in-up animate-delay-400">
            <Button 
              size="lg" 
              onClick={() => {
                setShowMembershipModal(true);
                // Disabled for construction
              }} 
              disabled
              className="bg-gray-600 text-gray-400 font-normal px-8 py-6 border border-gray-600 text-base cursor-not-allowed"
            >
              <Users className="w-4 h-4 mr-2" />
              Join Our Community (Coming Soon)
            </Button>
          </div>
        </div>
      </section>

      <MembershipModal 
        isOpen={showMembershipModal} 
        onClose={() => setShowMembershipModal(false)}
        onShowAuth={() => setShowAuthModal(true)}
      />
      
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="relative">
            <button 
              onClick={() => setShowAuthModal(false)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-lg z-10 hover:bg-gray-100 transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
            <AuthTabs defaultTab="register" />
          </div>
        </div>
      )}
    </>;
};
export default HeroSection;