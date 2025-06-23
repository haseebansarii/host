
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Ghost } from "lucide-react";

const TasmaniaEventSection = () => {
  return (
    <section className="px-6 py-16 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <Card className="bg-card border-border animate-fade-in-up hover:shadow-lg transition-shadow duration-300">
          <CardContent className="p-12">
            <div className="flex items-center justify-center mb-8 bg-[#403514] py-6 px-8 rounded-lg hover:bg-[#503514] transition-colors duration-300">
              <Ghost className="w-8 h-8 text-white mr-3" />
              <h2 className="text-4xl font-bold text-white">Tasmania Paranormal Getaway</h2>
            </div>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed text-center">
              Join us for an unforgettable journey through Tasmania's most haunted locations. Experience the supernatural in one of the world's most mysterious islands. Explore historic prisons, asylums, and paranormal hotspots with expert guides and professional ghost hunting equipment.
            </p>
            
            <div className="text-center mb-8">
              <p className="text-lg font-semibold text-foreground mb-2">Starting Thursday, 12th February 2026</p>
              <p className="text-base text-muted-foreground">7-day immersive paranormal experience</p>
            </div>

            <div className="text-center mb-8">
              <Button 
                size="lg"
                className="bg-[#E7B008] hover:bg-[#E7B008]/90 text-black font-bold text-lg px-8 py-6 hover:scale-105 transition-transform duration-300"
              >
                Express Interest
              </Button>
            </div>
            
            {/* Tasmania Event Images - All 12 images including the 3 new ones */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/26042e60-cf5d-4c96-a902-1e594c2ac887.png" alt="Tasmania Historic Prison at Night" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/4572189f-dcfb-4b46-96f5-505f831379e9.png" alt="Tasmania Dark Underground Tunnel" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/99da6649-3d08-4a66-9743-c427409f4ecb.png" alt="Tasmania Historic Stone Prison Building" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/3a9d5d29-6717-4054-a0f2-d502674ba0ca.png" alt="Tasmania Historic Ruins with Tower" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/d17ab2f4-cf1e-4cd3-bc36-4b8c37bccebb.png" alt="Tasmania Historic Brick Tower" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/eef33603-dcb1-464c-89d1-427826a4794d.png" alt="Tasmania Prison Corridor Interior" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/c4073a85-3a13-4fca-84d2-a80f69168dfe.png" alt="Tasmania Historic Church Ruins" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/8eeb839b-33bf-41a9-a4e7-5e492fafd530.png" alt="Tasmania Historic Prison Windows View" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/177d0583-37f7-46a1-9345-caf5c96d1ae7.png" alt="Tasmania Bathroom with Checkered Floor and Bathtub" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/a653b4c2-6a98-42f0-ac11-8a62415fd841.png" alt="Tasmania Historic Reception Building at Night" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/c3b96909-7d97-4d03-8d02-8d6d159b0b0f.png" alt="Tasmania Historic Stone Building Facade" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img src="/lovable-uploads/1e2fc004-ea78-47b2-8901-6c2d2bb59477.png" alt="Tasmania Historic Prison Complex Ruins" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Tasmania Itinerary Preview Section */}
            <div className="mt-16 pt-12 border-t border-border">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-foreground mb-4">Where We're Going in Tasmania... <Ghost className="inline-block w-8 h-8 ml-2" /></h3>
                <p className="text-muted-foreground">A preview of our haunted destinations</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Port Arthur Historic Site</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Coal Mines Historic Site</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Hobart Penitentiary</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Richmond Gaol</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Willow Court Asylum</p>
                    <p className="text-sm text-muted-foreground">Includes a paranormal investigation experience</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground">Hobart Historic Tour</p>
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

export default TasmaniaEventSection;
