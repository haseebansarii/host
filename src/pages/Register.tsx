
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Star, Check } from "lucide-react";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navigation />
      
      <div className="flex-1 px-6 py-16">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-card border-border animate-fade-in-up">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center mb-4">
                <Star className="w-8 h-8 text-[#E7B008] mr-3" />
                <CardTitle className="text-3xl text-foreground">Become a VIP Member</CardTitle>
              </div>
              <p className="text-xl text-muted-foreground">
                Join our paranormal community and unlock exclusive benefits!
              </p>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="bg-[#E7B008]/10 border border-[#E7B008]/30 rounded-lg p-6">
                <h3 className="text-[#E7B008] font-bold text-lg mb-4">VIP Member Benefits</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-[#E7B008]" />
                    <span className="text-sm">React to events</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-[#E7B008]" />
                    <span className="text-sm">Comment on adventures</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-[#E7B008]" />
                    <span className="text-sm">Early booking access</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-[#E7B008]" />
                    <span className="text-sm">Exclusive member events</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-[#E7B008]" />
                    <span className="text-sm">Access to member dashboard</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-[#E7B008]" />
                    <span className="text-sm">Special merchandise discounts</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-900/20 to-orange-900/20 border border-purple-500/30 rounded-lg p-6">
                <h3 className="text-purple-300 font-bold text-lg mb-3">Next Room Member</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Upgrade to Next Room Member status by booking your first paranormal adventure and unlock even more exclusive benefits!
                </p>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-purple-300" />
                  <span className="text-sm text-purple-200">Priority booking for limited events!</span>
                </div>
              </div>

              <div className="text-center space-y-4">
                <Link to="/login">
                  <Button size="lg" className="text-lg px-8 py-6">
                    <Star className="w-5 h-5 mr-2" />
                    Join the Paranormal Community
                  </Button>
                </Link>
                
                <p className="text-muted-foreground text-sm">
                  Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in here</Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Register;
