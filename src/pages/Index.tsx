
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Construction, Clock, MapPin, Users, Ghost } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      {/* Construction Notice */}
      <section className="bg-yellow/20 border-b border-border px-6 py-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-2">
            <Construction className="w-6 h-6 text-yellow mr-2" />
            <h2 className="text-lg font-semibold text-yellow">Website Under Construction</h2>
          </div>
          <p className="text-yellow/80">
            We're working on an exciting new version of our site. Check back soon for updates!
          </p>
        </div>
      </section>
      
      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32">
        <div className="max-w-6xl mx-auto text-center animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
            Paranormal Holiday
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto">
            Your invited on an unforgettable adventure, where you can experience the thrill of the unknown and explore the unexplained in historical destinations. Our custom travel events are meticulously designed to offer a unique and immersive experience.
          </p>
        </div>
      </section>

      {/* Content Blocks */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* History Card */}
            <Card className="bg-card border-border hover:border-primary transition-all duration-300 animate-slide-in group">
              <CardContent className="p-8 text-center">
                <div className="w-full h-80 bg-muted rounded-lg mb-6 overflow-hidden">
                  <img 
                    src="/lovable-uploads/75bad374-f637-42a4-8e46-4c2586f5e6ef.png" 
                    alt="Historical Cemetery Site" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-2xl font-bold text-foreground">History</h3>
                </div>
                <p className="text-muted-foreground">
                  Exploring historical locations can be a fascinating way to learn about history, hear the stories and immerse oneself in the past.
                </p>
              </CardContent>
            </Card>

            {/* Paranormal Card */}
            <Card className="bg-card border-border hover:border-primary transition-all duration-300 animate-slide-in animate-delay-200 group">
              <CardContent className="p-8 text-center">
                <div className="w-full h-80 bg-muted rounded-lg mb-6 overflow-hidden">
                  <img 
                    src="/lovable-uploads/fa16fee3-8ff4-4e74-87de-a8cdf31b6d76.png" 
                    alt="Prison Cell Investigation" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center justify-center mb-4">
                  <Ghost className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-2xl font-bold text-foreground">Paranormal</h3>
                </div>
                <p className="text-muted-foreground">
                  Paranormal investigations with local guides to ensure that your investigation is conducted in a professional and respectful manner.
                </p>
              </CardContent>
            </Card>

            {/* Travel Card */}
            <Card className="bg-card border-border hover:border-primary transition-all duration-300 animate-slide-in animate-delay-400 group">
              <CardContent className="p-8 text-center">
                <div className="w-full h-80 bg-muted rounded-lg mb-6 overflow-hidden">
                  <img 
                    src="/lovable-uploads/65276865-9bdf-4c95-83f9-909bbcea53cb.png" 
                    alt="Travel Group in Desert" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-2xl font-bold text-foreground">Travel</h3>
                </div>
                <p className="text-muted-foreground">
                  Group travel is a great way to bond with others and create lasting memories, while experiencing likeminded interest in history and paranormal.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tasmania Trip Section */}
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
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      <span className="text-sm">Event Image {i}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* USA Trip Section */}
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
              
              {/* USA Event Images */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square bg-muted rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300">
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                      <span className="text-sm">Event Image {i}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
