
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-orange-500 mb-2">Contact Us</CardTitle>
              <p className="text-slate-300">
                Get in touch for any questions about our paranormal travel experiences
              </p>
            </CardHeader>
            <CardContent className="text-center space-y-8">
              <div className="flex items-center justify-center space-x-3">
                <Mail className="w-6 h-6 text-orange-500" />
                <span className="text-xl">
                  For any questions, please contact Rob at{" "}
                  <a 
                    href="mailto:rob@athleticahq.com.au" 
                    className="text-orange-500 hover:text-orange-400 transition-colors"
                  >
                    rob@athleticahq.com.au
                  </a>
                </span>
              </div>
              
              <p className="text-slate-300">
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
