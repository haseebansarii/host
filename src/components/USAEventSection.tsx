
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Ghost } from "lucide-react";

const USAEventSection = () => {
  return (
    <section className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <Card className="bg-card border-border animate-fade-in-up">
          <CardContent className="p-12">
            <div className="flex items-center justify-center mb-8">
              <MapPin className="w-8 h-8 text-primary mr-3" />
              <h2 className="text-4xl font-bold text-foreground">USA Paranormal Road Trip</h2>
            </div>
            <p className="text-lg text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed text-center">
              Explore America's most haunted destinations in California and Nevada, from the Winchester Mystery House and Alcatraz Prison to the strange and very haunted Clown Motel and Mizpah Hotel. Experience an overnight stay and the history at iconic sites like the USS Hornet. Visit Goldfield High School, Death Valley and many more.
            </p>
            <blockquote className="text-2xl font-semibold text-foreground italic mb-8 text-center">
              "Immerse yourself into some of America's most haunted destinations."
            </blockquote>
            <p className="text-lg text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed text-center">
              More details coming soon
            </p>
            <div className="text-center mb-8">
              <p className="text-lg font-semibold text-foreground">Starting Friday, 6th November 2026</p>
            </div>
            
            {/* USA Event Images - All 6 correct images */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8 mb-12">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/4c00d34b-5cbc-4b56-bb40-0c8532977dfe.png"
                  alt="Winchester Mystery House"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/d385394e-cea5-4a7f-bc0a-c0de71204322.png"
                  alt="USS Hornet Aircraft Carrier"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/08749b4c-c7d7-430a-bb67-ad1a2b525664.png"
                  alt="Alcatraz Prison Cell Block"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/bc08f67a-98a2-49a6-861d-b32448f65e49.png"
                  alt="Old Washoe Club Virginia City"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/a0dd8728-eb38-4404-90cf-8b819b9bbaaf.png"
                  alt="Desert Ghost Art Installation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                <img 
                  src="/lovable-uploads/f838d783-ddb4-433a-94ea-aa74aef710d1.png"
                  alt="Zak Bagan's Haunted Museum"
                  className="w-full h-full object-cover"
                />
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
                    <p className="font-semibold text-foreground">Mackie Mansion</p>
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
                    <p className="font-semibold text-foreground">Zak Bagans' The Haunted Museum</p>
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
