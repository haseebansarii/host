
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface FullWidthEventSectionProps {
  title: string;
  description: string;
  backgroundImage?: string;
  ctaText: string;
  onCtaClick: () => void;
  icon?: React.ReactNode;
}

const FullWidthEventSection = ({ 
  title, 
  description, 
  backgroundImage, 
  ctaText, 
  onCtaClick,
  icon 
}: FullWidthEventSectionProps) => {
  return (
    <div className="w-full">
      <Card 
        className="relative w-full rounded-none border-0 border-t border-b border-[#E7B008]/30 bg-gradient-to-r from-matt-black via-charcoal/80 to-matt-black hover:from-charcoal/90 hover:via-matt-black hover:to-charcoal/90 transition-all duration-500 overflow-hidden group"
        style={{
          backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'multiply'
        }}
      >
        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors duration-500" />
        <div className="relative z-10 py-16 px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-center space-x-4">
              {icon && (
                <div className="text-[#E7B008] text-4xl">
                  {icon}
                </div>
              )}
              <h2 className="text-4xl md:text-5xl font-bold text-[#E7B008] group-hover:text-[#E7B008] transition-colors duration-500">
                {title}
              </h2>
            </div>
            
            <p className="text-xl text-ivory/90 max-w-2xl mx-auto leading-relaxed">
              {description}
            </p>
            
            <div className="pt-4">
              <Button 
                onClick={onCtaClick}
                size="lg"
                className="bg-[#E7B008] hover:bg-[#E7B008]/90 text-black font-bold text-lg px-8 py-6 group-hover:scale-105 transition-transform duration-300"
              >
                {ctaText}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default FullWidthEventSection;
