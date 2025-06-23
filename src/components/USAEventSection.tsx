
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Ghost } from "lucide-react";

const USAEventSection = () => {
  return (
    <section className="px-6 py-16 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <Card className="bg-card border-border animate-fade-in-up hover:shadow-lg transition-shadow duration-300">
          <CardContent className="p-12">
            <div className="flex items-center justify-center mb-8 bg-[#403514] py-8 px-8 rounded-lg hover:bg-[#503514] transition-colors duration-300">
              <Ghost className="w-8 h-8 text-white mr-3" />
              <h2 className="text-4xl font-bold text-white">USA Paranormal Road Trip</h2>
            </div>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed text-center">
              Explore America's most haunted destinations in California and Nevada, from the Winchester Mystery House and Alcatraz Prison to the strange and very haunted Clown Motel and Mizpah Hotel. Experience an overnight stay and the history at iconic sites like the USS Hornet. Visit Goldfield High School, Death Valley and many more.
            </p>
            
            <blockquote className="text-2xl font-semibold text-foreground italic mb-8 text-center">
              "Immerse yourself into some of America's most haunted destinations."
            </blockquote>
            
            <div className="text-center mb-8">
              <p className="text-lg font-semibold text-foreground mb-2">Starting Friday, 6th November 2026</p>
              <p className="text-base text-muted-foreground">Epic cross-country paranormal adventure</p>
            </div>

            <div className="text-center mb-8">
              <Button 
                size="lg"
                className="bg-[#E7B008] hover:bg-[#E7B008]/90 text-black font-bold text-lg px-8 py-6 hover:scale-105 transition-transform duration-300"
              >
                Join the Adventure
              </Button>
            </div>
            
            {/* USA Event Images - Updated with replacement image */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8 mb-12">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/3d1461fc-1978-4875-929d-98760f761778.png" alt="Winchester Mystery House Rooftop" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/d696ad03-98c3-4961-80ad-bfa67c6225fb.png" alt="Winchester Mystery House Exterior" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/47b7a418-5a90-496a-a00b-947e896accfc.png" alt="USS Hornet Medical Bay" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/bdf6a601-1274-4e6d-956a-531759ce175b.png" alt="USS Hornet Aircraft Carrier Exterior" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/34dd0d8f-e97e-4879-a1b9-b59f31aeecde.png" alt="Golden Gate Bridge View from Alcatraz" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/f6b13dd3-2cea-4b6b-a281-d685515aba9b.png" alt="Alcatraz Prison Cell Block" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/258f3f8c-fa41-4115-a4e0-822eed27c937.png" alt="Alcatraz Prison Cells" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/99da6649-3d08-4a66-9743-c427409f4ecb.png" alt="Historic Paranormal Location" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/a853a617-533d-44e1-861c-d810e97d5784.png" alt="Historic Wooden Staircase Interior" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/52ba1b63-5dea-4f26-8a5c-16d496c2a433.png" alt="Pioneer Saloon Historic Building" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/4b6bf533-d28a-4222-8356-d4f21e908dc6.png" alt="Washoe Club Virginia City Visit" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/7ace55cb-c443-4cb6-9118-c059fb488176.png" alt="Gold Hill Hotel & Saloon Evening" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Itinerary Preview Section */}
            <div className="mt-16 pt-12 border-t border-border">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-foreground mb-4">Where We're Going... <Ghost className="inline-block w-8 h-8 ml-2" /></h3>
                <p className="text-muted-foreground">A preview of our haunted destinations</p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Winchester Mystery House</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">USS Hornet – Haunted Aircraft Carrier</p>
                    <p className="text-sm text-muted-foreground">Overnight Stay</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Alcatraz Prison</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Golden Gate Bridge</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Old Washoe Club</p>
                    <p className="text-sm text-muted-foreground">Overnight Stay</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Mackay Mansion</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Goldfield Hotel</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Goldfield High School</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Mizpah Hotel</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Amargosa Opera House</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Pioneer Saloon</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Zak Bagans The Haunted Museum</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default USAEventSection;
