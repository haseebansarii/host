import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";
const Footer = () => {
  return <footer className="bg-matt-black dark:bg-matt-black light:bg-sidebar text-ivory py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white dark:text-white light:text-black">Paranormal Holiday</h3>
            <p className="text-sm text-ivory/80 dark:text-ivory/80 light:text-black">Step into a time capsule at
some of the world's most
haunted destinations.</p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white dark:text-white light:text-black">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/events" className="block text-sm text-muted-foreground hover:text-[#403514] transition-colors">
                Events
              </Link>
              <Link to="/store" className="block text-sm text-muted-foreground hover:text-[#403514] transition-colors">
                Store
              </Link>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-[#403514] transition-colors">
                Contact
              </Link>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white dark:text-white light:text-black">Legal</h4>
            <div className="space-y-2">
              <Link to="/privacy" className="block text-sm text-muted-foreground hover:text-[#403514] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="block text-sm text-muted-foreground hover:text-[#403514] transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white dark:text-white light:text-black">Contact Info</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Email: rob@athleticahq.com.au</p>
              <p>Phone: +61 400 015 030</p>
              <div className="flex space-x-4 mt-6">
                <a href="https://instagram.com/paranormalholiday" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#403514] transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://facebook.com/paranormalgetaway" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#403514] transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://youtube.com/@robcoadadventures" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#403514] transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-ivory/20 dark:border-ivory/20 light:border-gray-400 mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">© 2025 Paranormal Holiday. All rights reserved.</p>
        </div>
      </div>
    </footer>;
};
export default Footer;