
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Clock, Search, Users } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
            Paranormal Holiday
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto">
            Custom travel experiences to historical and unexplained locations.
          </p>
          
          <Link to="/register">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 text-lg">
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
            <Card className="bg-slate-800 border-slate-700 hover:border-orange-500 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <div className="h-48 bg-slate-700 rounded-lg mb-6 flex items-center justify-center">
                  <span className="text-slate-400">Historical Site Image</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-orange-500">History</h3>
                <p className="text-slate-300">
                  Exploring the past through immersive visits to historical sites.
                </p>
              </CardContent>
            </Card>

            {/* Paranormal Card */}
            <Card className="bg-slate-800 border-slate-700 hover:border-orange-500 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-white" />
                </div>
                <div className="h-48 bg-slate-700 rounded-lg mb-6 flex items-center justify-center">
                  <span className="text-slate-400">Paranormal Investigation Image</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-orange-500">Paranormal</h3>
                <p className="text-slate-300">
                  Investigations guided by local experts in a respectful, research-based approach.
                </p>
              </CardContent>
            </Card>

            {/* Travel Card */}
            <Card className="bg-slate-800 border-slate-700 hover:border-orange-500 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="h-48 bg-slate-700 rounded-lg mb-6 flex items-center justify-center">
                  <span className="text-slate-400">Travel Group Image</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-orange-500">Travel</h3>
                <p className="text-slate-300">
                  Small group travel focused on shared interest and genuine experience.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
