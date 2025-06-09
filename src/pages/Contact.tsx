
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white border-muted">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-black mb-2">Contact Us</CardTitle>
              <p className="text-charcoal">
                Get in touch for any questions about our paranormal travel experiences
              </p>
            </CardHeader>
            <CardContent className="text-center space-y-8">
              <div className="flex items-center justify-center space-x-3">
                <Mail className="w-6 h-6 text-charcoal" />
                <span className="text-xl">
                  For any questions, please contact Rob at{" "}
                  <a 
                    href="mailto:rob@athleticahq.com.au" 
                    className="text-charcoal hover:text-black transition-colors underline"
                  >
                    rob@athleticahq.com.au
                  </a>
                </span>
              </div>
              
              <p className="text-charcoal">
                Or reach out via our social media channels
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Contact;
