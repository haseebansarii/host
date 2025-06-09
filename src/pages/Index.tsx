
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Clock, Search, Users, Construction } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />
      
      {/* Construction Notice */}
      <section className="bg-yellow-100 border-b border-yellow-300 px-6 py-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-2">
            <Construction className="w-6 h-6 text-yellow-600 mr-2" />
            <h2 className="text-lg font-semibold text-yellow-800">Website Under Construction</h2>
          </div>
          <p className="text-yellow-700">
            We're working on an exciting new version of our site. Check back soon for updates!
          </p>
        </div>
      </section>
      
      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-black">
            Paranormal Holiday
          </h1>
          <p className="text-xl md:text-2xl text-black mb-12 max-w-4xl mx-auto">
            Your invited on an unforgettable adventure, where you can experience the thrill of the unknown and explore the unexplained in historical destinations. Our custom travel events are meticulously designed to offer a unique and immersive experience.
          </p>
        </div>
      </section>

      {/* Content Blocks */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* History Card */}
            <Card className="bg-white border-muted hover:border-black transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <div className="w-full h-80 bg-muted rounded-lg mb-6 overflow-hidden">
                  <img 
                    src="/lovable-uploads/75bad374-f637-42a4-8e46-4c2586f5e6ef.png" 
                    alt="Historical Cemetery Site" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black">History</h3>
                <p className="text-black">
                  Exploring historical locations can be a fascinating way to learn about history, hear the stories and immerse oneself in the past.
                </p>
              </CardContent>
            </Card>

            {/* Paranormal Card */}
            <Card className="bg-white border-muted hover:border-black transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-white" />
                </div>
                <div className="w-full h-80 bg-muted rounded-lg mb-6 overflow-hidden">
                  <img 
                    src="/lovable-uploads/fa16fee3-8ff4-4e74-87de-a8cdf31b6d76.png" 
                    alt="Prison Cell Investigation" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black">Paranormal</h3>
                <p className="text-black">
                  Paranormal investigations with local guides to ensure that your investigation is conducted in a professional and respectful manner.
                </p>
              </CardContent>
            </Card>

            {/* Travel Card */}
            <Card className="bg-white border-muted hover:border-black transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="w-full h-80 bg-muted rounded-lg mb-6 overflow-hidden">
                  <img 
                    src="/lovable-uploads/65276865-9bdf-4c95-83f9-909bbcea53cb.png" 
                    alt="Travel Group in Desert" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black">Travel</h3>
                <p className="text-black">
                  Group travel is a great way to bond with others and create lasting memories, while experiencing likeminded interest in history and paranormal.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* USA Trip Section - Info Only */}
      <section className="px-6 py-16 bg-muted">
        <div className="max-w-6xl mx-auto">
          <Card className="bg-white border-black">
            <CardContent className="p-12">
              <h2 className="text-4xl font-bold mb-8 text-black text-center">USA Paranormal Road Trip</h2>
              <p className="text-lg text-black mb-8 max-w-4xl mx-auto leading-relaxed text-center">
                Explore America's most haunted destinations in California and Nevada, from the Winchester Mystery House and Alcatraz Prison to the strange and very haunted Clown Motel and Mizpah Hotel. Experience an overnight stay and the history at iconic sites like the USS Hornet. Visit Goldfield High School, Death Valley and many more.
              </p>
              <blockquote className="text-2xl font-semibold text-black italic mb-8 text-center">
                "Immerse yourself into some of America's most haunted destinations."
              </blockquote>
              <div className="text-center">
                <p className="text-lg font-semibold text-black">October/November 2026: More details coming soon</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Tasmania Trip Section - Info Only */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <Card className="bg-white border-black">
            <CardContent className="p-12">
              <h2 className="text-4xl font-bold mb-8 text-black text-center">Tasmania Paranormal Getaway</h2>
              <p className="text-lg text-black mb-8 max-w-4xl mx-auto leading-relaxed text-center">
                More details coming soon
              </p>
              <div className="text-center">
                <p className="text-lg font-semibold text-black">Starting Thursday, 12th February 2026</p>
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
