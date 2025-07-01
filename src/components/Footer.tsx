
import { Separator } from "@/components/ui/separator";
import { Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/50 dark:bg-card text-foreground py-8 w-full border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-4 text-left">Paranormal Holiday</h3>
            <p className="text-muted-foreground text-sm text-left">
              Experience the unexplained with expert guides and exclusive access to haunted locations.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 text-left">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/events" className="text-muted-foreground hover:text-foreground transition-colors">Live Events</a></li>
              <li><a href="/store" className="text-muted-foreground hover:text-foreground transition-colors">Store</a></li>
              <li><a href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact Us</a></li>
            </ul>
            
            <h4 className="font-semibold mb-3 mt-6 text-left">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a></li>
              <li><a href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 text-left">Contact Info</h4>
            <div className="text-sm text-muted-foreground space-y-1 mb-4">
              <p className="text-left">Email: info@paranormalholiday.com</p>
              <p className="text-left">Phone: +61 (0) 123 456 789</p>
            </div>
            
            <h4 className="font-semibold mb-3 text-left">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="https://instagram.com/paranormalgetaway" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com/paranormalgetaway" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://youtube.com/robcoadadventures" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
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
  );
};

export default Footer;
