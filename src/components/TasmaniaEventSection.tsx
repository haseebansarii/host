
import { Card, CardContent } from "@/components/ui/card";
import { MapPin } from "lucide-react";

const TasmaniaEventSection = () => {
  return (
    <section className="px-6 py-16 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <Card className="bg-card border-border animate-fade-in-up">
          <CardContent className="p-12">
            <div className="flex items-center justify-center mb-8">
              <MapPin className="w-8 h-8 text-primary mr-3" />
              <h2 className="text-4xl font-bold text-foreground">Tasmania Paranormal Getaway</h2>
            </div>
            <p className="text-lg text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed text-center">
              More details coming soon
            </p>
            <div className="text-center mb-8">
              <p className="text-lg font-semibold text-foreground">Starting Thursday, 12th February 2026</p>
            </div>
            
            {/* Tasmania Event Images */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/26042e60-cf5d-4c96-a902-1e594c2ac887.png"
                  alt="Tasmania Historic Prison at Night"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/ec7e970f-a6d3-4415-9012-ce6507aa6a3b.png"
                  alt="Tasmania Historic Stone Ruins"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/6b12c533-215e-4f16-9c0d-0dd51406acb2.png"
                  alt="Tasmania Prison Cell Corridor"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/4572189f-dcfb-4b46-96f5-505f831379e9.png"
                  alt="Tasmania Dark Underground Tunnel"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/82af071b-71ca-4384-9254-235f632fc495.png"
                  alt="Tasmania Historic Building"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/8eb07609-de9a-4995-ba0f-7abd0f77a8a9.png"
                  alt="Tasmania Prison Stone Wall"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default TasmaniaEventSection;
