
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const TasmaniaInterestForm = () => {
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
      console.log("Tasmania Trip Interest:", formData);
      
      toast({
        title: "Interest Registered!",
        description: "You've been added to the Tasmania trip waitlist. We'll notify you when early bird opens.",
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
    <div className="bg-white border border-black rounded-lg p-6 mt-6">
      <h3 className="text-xl font-bold text-black mb-4">Register Interest - Tasmania Trip</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="tas-name" className="text-black">Name</Label>
            <Input
              id="tas-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              className="bg-white border-muted text-black focus:border-black"
            />
          </div>
          <div>
            <Label htmlFor="tas-email" className="text-black">Email</Label>
            <Input
              id="tas-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="bg-white border-muted text-black focus:border-black"
            />
          </div>
        </div>
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-black hover:bg-matt-black text-white"
        >
          {isSubmitting ? "Adding to Waitlist..." : "Join Tasmania Trip Waitlist"}
        </Button>
      </form>
    </div>
  );
};

export default TasmaniaInterestForm;
