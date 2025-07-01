
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import MembershipModal from "./MembershipModal";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface AuthTabsProps {
  defaultTab?: string;
}

const AuthTabs = ({ defaultTab = "login" }: AuthTabsProps) => {
  const [showMembershipModal, setShowMembershipModal] = useState(false);
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <>
      <div className="max-w-md mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <Card>
              <CardHeader className="text-center">
                <CardTitle>Welcome Back</CardTitle>
                <CardDescription>
                  Sign in to your Paranormal Holiday account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LoginForm />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="register">
            <Card>
              <CardHeader className="text-center">
                <CardTitle>Join the Community</CardTitle>
                <CardDescription>
                  Create your account to start your paranormal journey
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <RegisterForm />
                
                {/* Show membership benefits link only on register tab */}
                <div className="pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    className="w-full border-[#403514] text-[#403514] hover:bg-[#403514] hover:text-white"
                    onClick={() => setShowMembershipModal(true)}
                  >
                    Learn more about membership benefits
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <MembershipModal 
        isOpen={showMembershipModal} 
        onClose={() => setShowMembershipModal(false)} 
      />
    </>
  );
};

export default AuthTabs;
