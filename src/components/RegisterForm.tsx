
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Crown } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const RegisterForm = () => {
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [registerLoading, setRegisterLoading] = useState(false);

  const { signUp } = useAuth();
  const { toast } = useToast();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterLoading(true);
    
    // Block registration - site under construction
    toast({
      title: "Registrations Currently Closed",
      description: "Site under construction. Please check back soon!",
      variant: "destructive"
    });
    setRegisterLoading(false);
    return;
    
    // Original registration code commented out for construction
    /*
    try {
      const { error } = await signUp(registerEmail, registerPassword, registerName);
      if (error) {
        toast({
          title: "Registration Failed",
          description: error.message,
          variant: "destructive"
        });
      } else {
        toast({
          title: "Registration Successful!",
          description: "Please check your email to confirm your account."
        });
        // Clear form
        setRegisterEmail('');
        setRegisterPassword('');
        setRegisterName('');
      }
    } catch (error) {
      toast({
        title: "Registration Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setRegisterLoading(false);
    }
    */
  };

  return (
    <>
      <div className="rounded-lg p-4 text-center mb-4 bg-orange-100 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800">
        <p className="text-orange-700 dark:text-orange-300 font-medium text-sm">
          🚧 Registrations are currently closed — site under construction
        </p>
      </div>
      
      <div className="rounded-lg p-4 text-center mb-4 bg-[#FFFAF0] dark:bg-[#403514] border border-[#F1B440]/30 dark:border-[#E7B008]/30">
        <p className="text-[#F1B440] dark:text-[#E7B008] font-medium text-sm">
          VIP Member Benefits: React to events • Comment on adventures • Early booking access
        </p>
      </div>
      
      <form onSubmit={handleRegister} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="register-name">Full Name</Label>
          <Input 
            id="register-name" 
            type="text" 
            placeholder="Enter your full name" 
            value={registerName} 
            onChange={(e) => setRegisterName(e.target.value)} 
            required 
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-email">Email</Label>
          <Input 
            id="register-email" 
            type="email" 
            placeholder="Enter your email" 
            value={registerEmail} 
            onChange={(e) => setRegisterEmail(e.target.value)} 
            required 
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-password">Password</Label>
          <Input 
            id="register-password" 
            type="password" 
            placeholder="Create a password" 
            value={registerPassword} 
            onChange={(e) => setRegisterPassword(e.target.value)} 
            showPasswordToggle={true}
            required 
          />
        </div>
        <Button type="submit" className="w-full bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]" disabled={registerLoading}>
          <Crown className="w-4 h-4 mr-2" />
          {registerLoading ? "Creating Account..." : "Become a VIP Member"}
        </Button>
      </form>
    </>
  );
};

export default RegisterForm;
