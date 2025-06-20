
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ConstructionBanner from "@/components/ConstructionBanner";
import ContentBlocks from "@/components/ContentBlocks";
import TasmaniaEventSection from "@/components/TasmaniaEventSection";
import USAEventSection from "@/components/USAEventSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <ConstructionBanner />
      <ContentBlocks />
      <TasmaniaEventSection />
      <USAEventSection />
      <Footer />
    </div>
  );
};

export default Index;
