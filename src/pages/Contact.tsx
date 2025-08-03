import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from '@/lib/supabase';
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send, ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const navigate = useNavigate();
  const location = useLocation();
  const canGoBack = location.state?.from === '/dashboard';
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setSubmitting(true);
    
  //   try {
  //     const response = await fetch('/api/send-contact-email', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify(formData),
  //     });

  //     if (response.ok) {
  //       toast({
  //         title: "Message sent!",
  //         description: "Thank you for your message. We'll get back to you soon!",
  //       });
  //       // Clear form
  //       setFormData({ name: '', email: '', phone: '', message: '' });
  //     } else {
  //       throw new Error('Failed to send message');
  //     }
  //   } catch (error) {
  //     toast({
  //       title: "Error sending message",
  //       description: "Please try again later or contact us directly.",
  //       variant: "destructive",
  //     });
  //   } finally {
  //     setSubmitting(false);
  //   }
  // };



// ...existing code...

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setSubmitting(true);
  
  try {
    const { error } = await supabase
      .from('contact_messages')
      .insert([{
        name: formData.name,
        email: formData.email,
        phone: formData.phone || null, // Handle empty phone numbers
        message: formData.message
      }]);

    if (error) throw error;

    toast({
      title: "Message sent!",
      description: "Thank you for your message. We'll get back to you soon!",
    });
    // Clear form
    setFormData({ name: '', email: '', phone: '', message: '' });
  } catch (error) {
    console.error('Contact form error:', error);
    toast({
      title: "Error sending message",
      description: "Please try again later or contact us directly.",
      variant: "destructive",
    });
  } finally {
    setSubmitting(false);
  }
};

// ...existing code...





  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  return <div className="min-h-screen bg-background text-foreground">
      <VerticalSidebar />
      <div className="md:ml-16">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-2xl mx-auto">
            <Button 
              variant="ghost" 
              onClick={() => canGoBack ? navigate('/dashboard') : navigate('/')}
              className="mb-6 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            
            <Card className="bg-card border-border animate-fade-in-up">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl text-foreground mb-4 text-left">Get In Touch</CardTitle>
                <p className="text-muted-foreground text-left">
                  Ready to embark on your paranormal adventure?
                </p>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input id="name" name="name" type="text" required value={formData.name} onChange={handleChange} className="bg-background border-input" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} className="bg-background border-input" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      type="tel" 
                      value={formData.phone} 
                      onChange={(e) => {
                        // Only allow digits, spaces, hyphens, parentheses, and plus sign
                        const value = e.target.value.replace(/[^0-9\s\-\(\)\+]/g, '');
                        setFormData({ ...formData, phone: value });
                      }}
                      placeholder="+61 400 000 000"
                      className="bg-background border-input" 
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea id="message" name="message" required rows={6} value={formData.message} onChange={handleChange} className="bg-background border-input resize-none" />
                  </div>
                  
                  <Button type="submit" className="w-full bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]" disabled={submitting}>
                    <Send className="w-4 h-4 mr-2" />
                    {submitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>;
};
export default Contact;