
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ContentBlocks from "@/components/ContentBlocks";
import VerticalSidebar from "@/components/VerticalSidebar";
import TasmaniaEventSection from "@/components/TasmaniaEventSection";
import USAEventSection from "@/components/USAEventSection";
import TasmaniaInterestForm from "@/components/TasmaniaInterestForm";
import USAInterestForm from "@/components/USAInterestForm";
import { useState } from "react";

const Index = () => {
  const [showTasmaniaForm, setShowTasmaniaForm] = useState(false);
  const [showUSAForm, setShowUSAForm] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <VerticalSidebar />
      <div>
        <Navigation />
        <div className="pt-20">
          <HeroSection />
          <ContentBlocks />
          
          {/* Event Sections */}
          <TasmaniaEventSection />
          <USAEventSection />
          
          <Footer />
        </div>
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
