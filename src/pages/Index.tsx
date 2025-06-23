
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ConstructionBanner from "@/components/ConstructionBanner";
import ContentBlocks from "@/components/ContentBlocks";
import VerticalSidebar from "@/components/VerticalSidebar";
import FullWidthEventSection from "@/components/FullWidthEventSection";
import TasmaniaInterestForm from "@/components/TasmaniaInterestForm";
import USAInterestForm from "@/components/USAInterestForm";
import { useState } from "react";
import { Ghost, Plane } from "lucide-react";

const Index = () => {
  const [showTasmaniaForm, setShowTasmaniaForm] = useState(false);
  const [showUSAForm, setShowUSAForm] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <VerticalSidebar />
      <div className="md:ml-16">
        <Navigation />
        <HeroSection />
        <ConstructionBanner />
        <ContentBlocks />
        
        {/* New Full-Width Event Sections */}
        <div className="space-y-0">
          <FullWidthEventSection
            title="Tasmania Paranormal Getaway"
            description="Join us for an unforgettable journey through Tasmania's most haunted locations. Experience the supernatural in one of the world's most mysterious islands."
            backgroundImage="/lovable-uploads/4572189f-dcfb-4b46-96f5-505f831379e9.png"
            ctaText="Express Interest"
            onCtaClick={() => setShowTasmaniaForm(true)}
            icon={<Ghost />}
          />
          
          <FullWidthEventSection
            title="USA Paranormal Road Trip"
            description="Embark on an epic cross-country adventure visiting America's most haunted destinations. From coast to coast, discover the spirits that roam the land."
            backgroundImage="/lovable-uploads/8b3c0821-2b1f-491f-a216-6e6ca21a9386.png"
            ctaText="Join the Adventure"
            onCtaClick={() => setShowUSAForm(true)}
            icon={<Plane />}
          />
        </div>
        
        <Footer />
      </div>

      {/* Interest Forms */}
      <TasmaniaInterestForm 
        isOpen={showTasmaniaForm} 
        onClose={() => setShowTasmaniaForm(false)} 
      />
      <USAInterestForm 
        isOpen={showUSAForm} 
        onClose={() => setShowUSAForm(false)} 
      />
    </div>
  );
};

export default Index;
