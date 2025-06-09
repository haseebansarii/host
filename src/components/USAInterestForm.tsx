
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const USAInterestForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Placeholder for Supabase integration
      console.log("USA Trip Interest:", formData);
      
      toast({
        title: "Interest Registered!",
        description: "You've been added to the USA trip waitlist. We'll notify you when early bird opens.",
      });
      
      setFormData({ name: "", email: "" });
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="bg-white border border-charcoal rounded-lg p-6 mt-6">
      <h3 className="text-xl font-bold text-black mb-4">Register Interest - USA Trip</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="usa-name" className="text-charcoal">Name</Label>
            <Input
              id="usa-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className="bg-white border-muted text-black focus:border-charcoal"
            />
          </div>
          <div>
            <Label htmlFor="usa-email" className="text-charcoal">Email</Label>
            <Input
              id="usa-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="bg-white border-muted text-black focus:border-charcoal"
            />
          </div>
        </div>
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-charcoal hover:bg-black text-white"
        >
          {isSubmitting ? "Adding to Waitlist..." : "Join USA Trip Waitlist"}
        </Button>
      </form>
    </div>
  );
};

export default USAInterestForm;
