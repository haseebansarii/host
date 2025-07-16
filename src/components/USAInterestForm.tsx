
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface USAInterestFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const USAInterestForm = ({ isOpen, onClose }: USAInterestFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const { toast } = useToast();

  const [submitting, setSubmitting] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('waitlist_submissions')
        .insert({
          event_name: 'USA Paranormal Road Trip',
          full_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          notes: formData.message
        });

      if (error) throw error;

      toast({
        title: "Interest Registered!",
        description: "Thank you for your interest in our USA Paranormal Road Trip. We'll be in touch soon!",
      });
      setFormData({ name: "", email: "", phone: "", message: "" });
      onClose();
    } catch (error) {
      console.error('Error submitting waitlist:', error);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl text-foreground">USA Paranormal Road Trip</DialogTitle>
          <p className="text-muted-foreground">Join the adventure! Let us know you're interested.</p>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div>
            <Input
              name="email"
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div>
            <Input
              name="phone"
              type="tel"
              placeholder="Your Phone (Optional)"
              value={formData.phone}
              onChange={handleInputChange}
            />
          </div>
          
          <div>
            <Textarea
              name="message"
              placeholder="Tell us about your paranormal interests and what excites you about this road trip..."
              value={formData.message}
              onChange={handleInputChange}
              className="min-h-[100px]"
            />
          </div>
          
          <Button type="submit" className="w-full bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]" disabled={submitting}>
            {submitting ? "Submitting..." : "Join the Adventure"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default USAInterestForm;
