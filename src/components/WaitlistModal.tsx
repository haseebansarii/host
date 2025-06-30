
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventName: string;
}

const WaitlistModal = ({ isOpen, onClose, eventName }: WaitlistModalProps) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Check for duplicate email
      const { data: existingSubmission } = await supabase
        .from('waitlist_submissions')
        .select('id')
        .eq('email', formData.email)
        .eq('event_name', eventName)
        .single();

      if (existingSubmission) {
        toast({
          title: "Already on waitlist",
          description: "You're already on the waitlist for this event.",
        });
        setIsSubmitting(false);
        return;
      }

      const { error } = await supabase
        .from('waitlist_submissions')
        .insert([{
          event_name: eventName,
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone || null,
          notes: formData.notes || null
        }]);

      if (error) throw error;

      toast({
        title: "Thanks!",
        description: "You've been added to the waitlist for this event.",
      });

      setFormData({ fullName: "", email: "", phone: "", notes: "" });
      onClose();
    } catch (error) {
      console.error('Error adding to waitlist:', error);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getDisplayEventName = () => {
    if (eventName === "American Haunted Road Trip") {
      return "American Paranormal Road Trip";
    }
    return eventName;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-left">
            <div className="space-y-1">
              <div>Join Waitlist</div>
              <div className="text-sm font-normal">{getDisplayEventName()}</div>
            </div>
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="phone">Mobile Number (optional)</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="notes">Notes or Questions (optional)</Label>
            <Textarea
              id="notes"
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting} 
              className="flex-1"
              style={{ backgroundColor: '#403514', color: '#E7B008' }}
            >
              {isSubmitting ? "Adding..." : "Join Waitlist"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default WaitlistModal;
