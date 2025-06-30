
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  };

  return (
    <>
      <div className="rounded-lg p-4 text-center mb-4 bg-[#FFFAF0] dark:bg-[#403514] border border-[#F1B440]/30 dark:border-[#E7B008]/30">
        <p className="text-[#F1B440] dark:text-[#E7B008] font-medium text-sm">
          VIP Member Benefits: React to events • Comment on adventures • Early booking access
        </p>
      </div>
      
      <form onSubmit={handleRegister} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="register-name" className="text-left block">Full Name</Label>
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
          <Label htmlFor="register-email" className="text-left block">Email</Label>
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
          <Label htmlFor="register-password" className="text-left block">Password</Label>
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
        <Button 
          type="submit" 
          className="w-full" 
          style={{ backgroundColor: '#403514', color: '#E7B008' }}
          disabled={registerLoading}
        >
          {registerLoading ? "Creating Account..." : "Become a VIP Member"}
        </Button>
      </form>
    </>
  );
};

export default RegisterForm;
