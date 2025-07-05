
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Ghost, Users } from "lucide-react";

const ContentBlocks = () => {
  return (
    <section className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {/* History Card */}
          <Card className="bg-card border-border hover:border-primary hover:border-opacity-50 transition-all duration-300 animate-slide-in group">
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
          <Card className="bg-card border-border hover:border-primary hover:border-opacity-50 transition-all duration-300 animate-slide-in animate-delay-200 group">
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
          <Card className="bg-card border-border hover:border-primary hover:border-opacity-50 transition-all duration-300 animate-slide-in animate-delay-400 group">
            <CardContent className="p-8 text-center">
              <div className="w-full h-80 bg-muted rounded-lg mb-6 overflow-hidden">
                <img 
                  src="/lovable-uploads/d6bb0a20-5da3-403a-8597-57978ced8709.png" 
                  alt="Travel Group in front of Historic Building" 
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
  );
};

export default ContentBlocks;
