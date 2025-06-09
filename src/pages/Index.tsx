
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Clock, Search, Users } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-black">
            Paranormal Holiday
          </h1>
          <p className="text-xl md:text-2xl text-charcoal mb-12 max-w-4xl mx-auto">
            Your invited on an unforgettable adventure, where you can experience the thrill of the unknown and explore the unexplained in historical destinations. Our custom travel events are meticulously designed to offer a unique and immersive experience.
          </p>
          
          <Link to="/register">
            <Button size="lg" className="bg-charcoal hover:bg-black text-white px-8 py-4 text-lg">
              Register Interest
            </Button>
          </Link>
        </div>
      </section>

      {/* Content Blocks */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* History Card */}
            <Card className="bg-white border-muted hover:border-charcoal transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-charcoal rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <div className="h-48 bg-muted rounded-lg mb-6 flex items-center justify-center">
                  <span className="text-charcoal">Historical Site Image</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black">History</h3>
                <p className="text-charcoal">
                  Exploring historical locations can be a fascinating way to learn about history, hear the stories and immerse oneself in the past.
                </p>
              </CardContent>
            </Card>

            {/* Paranormal Card */}
            <Card className="bg-white border-muted hover:border-charcoal transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-charcoal rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-white" />
                </div>
                <div className="h-48 bg-muted rounded-lg mb-6 flex items-center justify-center">
                  <span className="text-charcoal">Paranormal Investigation Image</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black">Paranormal</h3>
                <p className="text-charcoal">
                  Paranormal investigations with local guides to ensure that your investigation is conducted in a professional and respectful manner.
                </p>
              </CardContent>
            </Card>

            {/* Travel Card */}
            <Card className="bg-white border-muted hover:border-charcoal transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-charcoal rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="h-48 bg-muted rounded-lg mb-6 flex items-center justify-center">
                  <span className="text-charcoal">Travel Group Image</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-black">Travel</h3>
                <p className="text-charcoal">
                  Group travel is a great way to bond with others and create lasting memories, while experiencing likeminded interest in history and paranormal.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* USA Trip Section */}
      <section className="px-6 py-16 bg-muted">
        <div className="max-w-6xl mx-auto">
          <Card className="bg-white border-charcoal">
            <CardContent className="p-12 text-center">
              <h2 className="text-4xl font-bold mb-8 text-black">USA</h2>
              <p className="text-lg text-charcoal mb-8 max-w-4xl mx-auto leading-relaxed">
                Explore America's most haunted destinations in California and Nevada, from the Winchester Mystery House and Alcatraz Prison to the strange and very haunted Clown Motel and Mizpah Hotel. Experience an overnight stay and the history at iconic sites like the USS Hornet. Visit Goldfield High School, Death Valley and many more.
              </p>
              <blockquote className="text-2xl font-semibold text-black italic mb-8">
                "Immerse yourself into some of America's most haunted destinations."
              </blockquote>
              <div className="bg-charcoal text-white px-6 py-4 rounded-lg inline-block">
                <p className="text-lg font-semibold">October/November 2026: Extra early bird opening soon…</p>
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
