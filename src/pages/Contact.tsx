
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Instagram, Facebook, Youtube } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-card border-border animate-fade-in-up">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-foreground mb-4">Get In Touch</CardTitle>
              <p className="text-muted-foreground text-lg">
                Ready to embark on your paranormal adventure?
              </p>
            </CardHeader>
            <CardContent className="text-center space-y-8 p-8">
              <div className="bg-muted/30 rounded-lg p-6">
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <Mail className="w-6 h-6 text-primary" />
                  <span className="text-lg font-semibold text-foreground">Email Us</span>
                </div>
                <a 
                  href="mailto:rob@athleticahq.com.au" 
                  className="text-primary hover:text-primary/80 transition-colors text-lg font-medium underline"
                >
                  rob@athleticahq.com.au
                </a>
              </div>
              
              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  Or connect with us on social media
                </p>
                <div className="flex justify-center space-x-6">
                  <a 
                    href="https://instagram.com/paranormalholiday" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-[#403514] transition-colors"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a 
                    href="https://facebook.com/paranormalgetaway" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-[#403514] transition-colors"
                  >
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a 
                    href="https://youtube.com/@RobcoadAdventures" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-[#403514] transition-colors"
                  >
                    <Youtube className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Contact;
