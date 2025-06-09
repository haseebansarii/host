
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    eventInterest: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Placeholder for Supabase integration
      console.log("Form submission:", formData);
      
      toast({
        title: "Interest Registered!",
        description: "Thank you for your interest. We'll be in touch soon.",
      });
      
      setFormData({ name: "", email: "", eventInterest: "" });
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-white border-muted">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-black mb-2">Register Your Interest</CardTitle>
              <p className="text-charcoal">
                Join our community of paranormal travel enthusiasts
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-charcoal">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-white border-muted text-black focus:border-charcoal"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="text-charcoal">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-white border-muted text-black focus:border-charcoal"
                  />
                </div>
                
                <div>
                  <Label htmlFor="eventInterest" className="text-charcoal">Event Interest</Label>
                  <Textarea
                    id="eventInterest"
                    name="eventInterest"
                    placeholder="Tell us about what type of paranormal experiences interest you most..."
                    value={formData.eventInterest}
                    onChange={handleChange}
                    className="bg-white border-muted text-black focus:border-charcoal min-h-[120px]"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-charcoal hover:bg-black text-white py-3"
                >
                  {isSubmitting ? "Submitting..." : "Submit Interest"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Register;
