
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Construction } from "lucide-react";

const Login = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-md mx-auto">
          <Card className="bg-card border-border animate-fade-in-up">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Construction className="w-6 h-6 text-yellow mr-3" />
                <CardTitle className="text-2xl text-foreground">Account Login</CardTitle>
              </div>
              <p className="text-muted-foreground">
                Customer accounts are coming soon!
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-yellow/20 border border-yellow/30 rounded-lg p-4 text-center">
                <p className="text-yellow font-medium">
                  Account registration and login features are currently under development.
                </p>
              </div>
              
              <div className="space-y-4 opacity-50">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="Enter your email" disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" placeholder="Enter your password" disabled />
                </div>
                <Button className="w-full" disabled>
                  Sign In
                </Button>
              </div>
              
              <div className="text-center text-sm text-muted-foreground">
                <p>Don't have an account? Registration coming soon!</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Login;
