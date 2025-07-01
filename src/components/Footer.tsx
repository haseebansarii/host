
import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube } from "lucide-react";
import { useTheme } from "next-themes";

const Footer = () => {
  const { theme } = useTheme();
  
  return (
    <footer className={`w-full ${theme === 'light' ? 'bg-muted/10 border-t border-border' : 'bg-matt-black'} text-ivory py-12`}>
      <div className="max-w-none px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className={`text-xl font-bold ${theme === 'light' ? 'text-foreground' : 'text-white'} text-left`}>Paranormal Holiday</h3>
            <p className={`text-sm ${theme === 'light' ? 'text-muted-foreground' : 'text-ivory/80'} text-left`}>Step into a time capsule at some of the world's most haunted destinations.</p>
          </div>
          
          <div className="space-y-4">
            <h4 className={`font-semibold ${theme === 'light' ? 'text-foreground' : 'text-white'} text-left`}>Quick Links</h4>
            <div className="space-y-2 text-left">
              <Link to="/events" className={`block text-sm hover:text-[#403514] transition-colors text-left ${theme === 'light' ? 'text-muted-foreground' : 'text-ivory/80'}`}>
                Events
              </Link>
              <Link to="/store" className={`block text-sm hover:text-[#403514] transition-colors text-left ${theme === 'light' ? 'text-muted-foreground' : 'text-ivory/80'}`}>
                Store
              </Link>
              <Link to="/contact" className={`block text-sm hover:text-[#403514] transition-colors text-left ${theme === 'light' ? 'text-muted-foreground' : 'text-ivory/80'}`}>
                Contact
              </Link>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className={`font-semibold ${theme === 'light' ? 'text-foreground' : 'text-white'} text-left`}>Legal</h4>
            <div className="space-y-2 text-left">
              <Link to="/privacy" className={`block text-sm hover:text-[#403514] transition-colors text-left ${theme === 'light' ? 'text-muted-foreground' : 'text-ivory/80'}`}>
                Privacy Policy
              </Link>
              <Link to="/terms" className={`block text-sm hover:text-[#403514] transition-colors text-left ${theme === 'light' ? 'text-muted-foreground' : 'text-ivory/80'}`}>
                Terms & Conditions
              </Link>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className={`font-semibold ${theme === 'light' ? 'text-foreground' : 'text-white'} text-left`}>Contact Info</h4>
            <div className={`space-y-2 text-sm ${theme === 'light' ? 'text-muted-foreground' : 'text-ivory/80'} text-left`}>
              <p className="text-left">Email: rob@athleticahq.com.au</p>
              <p className="text-left">Phone: +61 400 015 030</p>
              <div className="flex items-center space-x-3 mt-3">
                <a 
                  href="https://instagram.com/paranormalholiday" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`${theme === 'light' ? 'text-muted-foreground hover:text-foreground' : 'text-ivory/80 hover:text-white'} transition-colors`}
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://facebook.com/paranormalgetaway" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`${theme === 'light' ? 'text-muted-foreground hover:text-foreground' : 'text-ivory/80 hover:text-white'} transition-colors`}
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://youtube.com/@robcoadadventures" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`${theme === 'light' ? 'text-muted-foreground hover:text-foreground' : 'text-ivory/80 hover:text-white'} transition-colors`}
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className={`border-t ${theme === 'light' ? 'border-border' : 'border-ivory/20'} mt-8 pt-8 text-center`}>
          <p className={`text-sm ${theme === 'light' ? 'text-muted-foreground' : 'text-ivory/60'}`}>© 2025 Paranormal Holiday. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
