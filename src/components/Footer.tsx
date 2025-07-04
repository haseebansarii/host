
import { Separator } from "@/components/ui/separator";
import { Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <div className="w-full bg-sidebar">
      {/* Top horizontal line */}
      <Separator className="w-full bg-border" />
      
      <footer className="w-full py-12">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
            {/* Quick Links */}
            <div className="text-left">
              <h4 className="font-semibold mb-3 text-sidebar-foreground">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="/events" className="text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Events</a></li>
                <li><a href="/store" className="text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Store</a></li>
                <li><a href="/contact" className="text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            
            {/* Terms and Conditions */}
            <div className="text-left">
              <h4 className="font-semibold mb-3 text-sidebar-foreground">Terms and Conditions</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="/privacy" className="text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
            
            {/* Contact Information */}
            <div className="text-left">
              <h4 className="font-semibold mb-3 text-sidebar-foreground">Contact Information</h4>
              <div className="text-sm text-sidebar-foreground/70 space-y-1 mb-4">
                <p>rob@athleticahq.com.au</p>
                <p>+61 400 015 030</p>
              </div>
              
              {/* Social Media Icons */}
              <div className="flex space-x-4">
                <a 
                  href="https://www.instagram.com/paranormalholiday" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://facebook.com/paranormalgetaway" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.youtube.com/@RobCoadAdventures" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Bottom horizontal line */}
          <Separator className="my-6 w-full bg-border" />
          
          <div className="text-center px-6">
            <p className="text-sm text-sidebar-foreground/70">
              © 2025 Paranormal Holiday. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
