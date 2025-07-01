
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";

const GroupTravelCard = () => {
  return (
    <section className="px-6 py-8">
      <div className="max-w-6xl mx-auto">
        <Card className="bg-card border-border hover:border-primary transition-all duration-300 animate-slide-in group">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left side - Image */}
              <div className="w-full h-80 bg-muted rounded-lg overflow-hidden">
                <img 
                  src="/lovable-uploads/65276865-9bdf-4c95-83f9-909bbcea53cb.png" 
                  alt="Group Travel Information" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
              </div>
              
              {/* Right side - Content */}
              <div className="space-y-6">
                <div className="flex items-center mb-4">
                  <Users className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-2xl font-bold text-foreground">Group Travel & Information</h3>
                </div>
                <p className="text-muted-foreground text-left leading-relaxed">
                  Join like-minded enthusiasts on unforgettable paranormal adventures. Our group travel experiences 
                  create lasting bonds while exploring the world's most haunted locations. Share the excitement, 
                  support each other through spine-chilling encounters, and make memories that will last a lifetime.
                </p>
                <div className="text-left">
                  <Button 
                    size="lg" 
                    className="bg-[#403514] hover:bg-[#403514]/90 text-white font-medium px-6 py-3 border border-[#403514]"
                  >
                    Join Our Community
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default GroupTravelCard;
