import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, LogIn } from "lucide-react";
import MembershipModal from "./MembershipModal";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
interface AuthTabsProps {
  defaultTab?: string;
}
const AuthTabs = ({
  defaultTab = 'login'
}: AuthTabsProps) => {
  const [showMembershipModal, setShowMembershipModal] = useState(false);
  return <>
      <Card className="bg-card border-border animate-fade-in-up max-w-md mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-foreground text-lg">Access the Paranormal Holiday Portal</CardTitle>
          <p className="text-muted-foreground text-sm">Create your account to start your paranormal journey.</p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={defaultTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login" className="flex items-center gap-2">
                <LogIn className="w-4 h-4" />
                Login
              </TabsTrigger>
              <TabsTrigger value="register" className="flex items-center gap-2">
                <Star className="w-4 h-4" />
                Register
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-4 mt-6">
              <LoginForm />
            </TabsContent>
            
            <TabsContent value="register" className="space-y-4 mt-6">
              <RegisterForm />
              
              <div className="mt-6 text-center">
                <Button variant="outline" onClick={() => setShowMembershipModal(true)} className="text-primary hover:text-primary/80 border-primary/20">
                  Learn more about membership benefits →
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <MembershipModal isOpen={showMembershipModal} onClose={() => setShowMembershipModal(false)} />
    </>;
};
export default AuthTabs;