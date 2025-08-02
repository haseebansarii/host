
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";
import { Mail } from "lucide-react";

const VIPWaitlistSection = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('vip_waitlist')
        .insert([{ email }]);

      if (error) {
        if (error.code === '23505') { // Unique constraint violation
          toast({
            title: "Already subscribed!",
            description: "This email is already on our VIP waitlist.",
          });
        } else {
          throw error;
        }
      } else {
        toast({
          title: "Welcome to the VIP Waitlist!",
          description: "You'll be the first to know about new events and early bird discounts.",
        });
        setEmail("");
      }
    } catch (error) {
      console.error('Error adding to VIP waitlist:', error);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="px-6 py-16 bg-card">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center mb-4">
          <Mail className="w-8 h-8 text-card-foreground mr-3" />
          <h2 className="text-3xl md:text-4xl font-bold text-card-foreground">Join the VIP Waitlist</h2>
        </div>
        <p className="text-xl text-card-foreground mb-8">
          Be the first to know where and when our events are happening and early bird discounts.
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="vip-email" className="sr-only">Email</Label>
              <Input
                id="vip-email"
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-background border-input text-foreground"
              />
            </div>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              {isSubmitting ? "Joining..." : "Join Waitlist"}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default VIPWaitlistSection;
