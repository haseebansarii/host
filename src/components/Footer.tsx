
import { Separator } from "@/components/ui/separator";
import { Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-sidebar dark:bg-sidebar z-10">
      <footer className="w-full h-full flex items-center justify-center">
        <div className="max-w-6xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-left text-foreground">Paranormal Holiday</h3>
              <p className="text-muted-foreground text-sm text-left">
                Step into a time capsule at some of the world's most haunted destinations.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 text-left text-foreground">Quick Links</h4>
              <ul className="space-y-2 text-sm text-left">
                <li><a href="/events" className="text-muted-foreground hover:text-[#403514] transition-colors">Events</a></li>
                <li><a href="/store" className="text-muted-foreground hover:text-[#403514] transition-colors">Store</a></li>
                <li><a href="/contact" className="text-muted-foreground hover:text-[#403514] transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 text-left text-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-left">
                <li><a href="/privacy" className="text-muted-foreground hover:text-[#403514] transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="text-muted-foreground hover:text-[#403514] transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 text-left text-foreground">Contact Info</h4>
              <div className="text-sm text-muted-foreground space-y-1 mb-4 text-left">
                <p>Email: rob@athleticahq.com.au</p>
                <p>Phone: +61 400 015 030</p>
              </div>
              
              <div className="flex space-x-4">
                <a href="https://www.instagram.com/paranormalholiday" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#403514] transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://facebook.com/paranormalgetaway" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#403514] transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://www.youtube.com/@RobCoadAdventures" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#403514] transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <Separator className="my-6" />
          
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              © 2025 Paranormal Holiday. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
