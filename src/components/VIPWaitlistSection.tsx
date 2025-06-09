
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const VIPWaitlistSection = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Placeholder for Supabase integration
      console.log("VIP Waitlist signup:", email);
      
      toast({
        title: "Welcome to the VIP Waitlist!",
        description: "You'll be the first to know about new events and early bird discounts.",
      });
      
      setEmail("");
    } catch (error) {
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
    <section className="px-6 py-16 bg-charcoal">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Join the VIP Waitlist</h2>
        <p className="text-xl text-white mb-8">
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
                className="bg-white border-white text-black focus:border-white"
              />
            </div>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-black hover:bg-matt-black text-white px-8"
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
