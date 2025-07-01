
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";
import { Send } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <VerticalSidebar />
      <div className="md:ml-16">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-2xl mx-auto">
            <Card className="bg-card border-border animate-fade-in-up">
              <CardHeader className="text-center">
                <div className="relative">
                  <CardTitle className="relative text-3xl text-foreground mb-2 z-10 text-left">Get In Touch</CardTitle>
                  <p className="text-muted-foreground text-left mt-2">
                    Ready to embark on your paranormal adventure?
                  </p>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-left block">Name *</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      type="text" 
                      required 
                      value={formData.name} 
                      onChange={handleChange} 
                      className="bg-background border-input" 
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-left block">Email *</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      required 
                      value={formData.email} 
                      onChange={handleChange} 
                      className="bg-background border-input" 
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-left block">Phone</Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      type="tel" 
                      value={formData.phone} 
                      onChange={handleChange} 
                      className="bg-background border-input" 
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-left block">Message *</Label>
                    <Textarea 
                      id="message" 
                      name="message" 
                      required 
                      rows={6} 
                      value={formData.message} 
                      onChange={handleChange} 
                      className="bg-background border-input resize-none" 
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full text-[#E7B008] hover:bg-[#403514]/90"
                    style={{ backgroundColor: '#403514' }}
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default Contact;
