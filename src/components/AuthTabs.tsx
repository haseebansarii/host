
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, LogIn } from "lucide-react";
import MembershipModal from "./MembershipModal";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import ForgotPasswordForm from "./ForgotPasswordForm";

interface AuthTabsProps {
  defaultTab?: string;
}

const AuthTabs = ({
  defaultTab = 'register'
}: AuthTabsProps) => {
  const [showMembershipModal, setShowMembershipModal] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  if (showForgotPassword) {
    return (
      <Card className="bg-card border-border animate-fade-in-up max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-center text-foreground">Reset Password</CardTitle>
        </CardHeader>
        <CardContent>
          <ForgotPasswordForm onBack={() => setShowForgotPassword(false)} />
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="bg-card border-border animate-fade-in-up max-w-md mx-auto max-h-[90vh] overflow-y-auto relative">
        <CardHeader className="text-center relative">
          <button 
            onClick={() => window.history.back()}
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
          <CardTitle className="text-foreground text-lg">Access the Paranormal Holiday Portal</CardTitle>
          <p className="text-muted-foreground text-sm">Create your account to start your paranormal journey.</p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={defaultTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger 
                value="login" 
                className="flex items-center gap-2 data-[state=active]:bg-black data-[state=active]:text-ivory"
              >
                <LogIn className="w-4 h-4" />
                Login
              </TabsTrigger>
              <TabsTrigger 
                value="register" 
                className="flex items-center gap-2 data-[state=active]:bg-black data-[state=active]:text-ivory"
              >
                <Star className="w-4 h-4" />
                Register
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-4 mt-6">
              <LoginForm onForgotPassword={() => setShowForgotPassword(true)} />
            </TabsContent>
            
            <TabsContent value="register" className="space-y-4 mt-6">
              <RegisterForm />
              
              <div className="mt-6 text-center">
                <Button 
                  onClick={() => setShowMembershipModal(true)} 
                  className="w-full border-[#403514] text-[#403514] hover:bg-[#403514] hover:text-white border bg-background transition-colors"
                >
                  Learn more about membership benefits 
                  <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <MembershipModal isOpen={showMembershipModal} onClose={() => setShowMembershipModal(false)} onShowAuth={() => {}} />
    </>
  );
};

export default AuthTabs;
