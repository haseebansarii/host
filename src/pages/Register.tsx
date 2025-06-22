
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Construction, Star } from "lucide-react";

const Register = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-md mx-auto">
          <Card className="bg-card border-border animate-fade-in-up">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Star className="w-6 h-6 text-[#E7B008] mr-3" />
                <CardTitle className="text-2xl text-foreground">Become a VIP Member</CardTitle>
              </div>
              <p className="text-muted-foreground">
                Join our paranormal community and unlock exclusive benefits!
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-[#E7B008]/10 border border-[#E7B008]/30 rounded-lg p-4 text-center">
                <p className="text-[#E7B008] font-medium text-sm">
                  VIP Member Benefits: React to events • Comment on adventures • Early booking access
                </p>
              </div>
              
              <div className="space-y-4 opacity-50">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" type="text" placeholder="Enter your full name" disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="Enter your email" disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" placeholder="Create a password" disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input id="confirmPassword" type="password" placeholder="Confirm your password" disabled />
                </div>
                <Button className="w-full" disabled>
                  Become a VIP Member
                </Button>
              </div>
              
              <div className="bg-yellow/20 border border-yellow/30 rounded-lg p-4 text-center">
                <div className="flex items-center justify-center mb-2">
                  <Construction className="w-4 h-4 text-yellow mr-2" />
                  <span className="text-yellow font-medium text-sm">Registration Coming Soon</span>
                </div>
                <p className="text-yellow/80 text-xs">
                  We're building an amazing member experience. Check back soon!
                </p>
              </div>
              
              <div className="text-center text-sm text-muted-foreground">
                <p>Already have an account? <Button variant="link" className="p-0 h-auto text-primary">Sign in here</Button></p>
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
