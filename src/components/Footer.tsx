
import { Separator } from "@/components/ui/separator";
import { Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <div className="w-screen bg-sidebar">
      {/* Top horizontal line */}
      <Separator className="w-full" />
      
      <footer className="w-full py-12">
        <div className="w-full px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-left text-sidebar-foreground">Paranormal Holiday</h3>
              <p className="text-sidebar-foreground/70 text-sm text-left">
                Step into a time capsule at some of the world's most haunted destinations.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 text-left text-sidebar-foreground">Quick Links</h4>
              <ul className="space-y-2 text-sm text-left">
                <li><a href="/events" className="text-sidebar-foreground/70 hover:text-[#403514] transition-colors">Events</a></li>
                <li><a href="/store" className="text-sidebar-foreground/70 hover:text-[#403514] transition-colors">Store</a></li>
                <li><a href="/contact" className="text-sidebar-foreground/70 hover:text-[#403514] transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 text-left text-sidebar-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-left">
                <li><a href="/privacy" className="text-sidebar-foreground/70 hover:text-[#403514] transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="text-sidebar-foreground/70 hover:text-[#403514] transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 text-left text-sidebar-foreground">Contact Info</h4>
              <div className="text-sm text-sidebar-foreground/70 space-y-1 mb-4 text-left">
                <p>Email: rob@athleticahq.com.au</p>
                <p>Phone: +61 400 015 030</p>
              </div>
              
              <div className="flex space-x-4">
                <a href="https://www.instagram.com/paranormalholiday" target="_blank" rel="noopener noreferrer" className="text-sidebar-foreground/70 hover:text-[#403514] transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://facebook.com/paranormalgetaway" target="_blank" rel="noopener noreferrer" className="text-sidebar-foreground/70 hover:text-[#403514] transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://www.youtube.com/@RobCoadAdventures" target="_blank" rel="noopener noreferrer" className="text-sidebar-foreground/70 hover:text-[#403514] transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <Separator className="my-6 w-full" />
          
          <div className="text-center">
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
