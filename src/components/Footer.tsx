
import { Facebook, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-foreground">© Paranormal Holiday 2025</p>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link to="/privacy" className="text-foreground hover:text-muted-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-foreground hover:text-muted-foreground transition-colors">
              Terms & Conditions
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <a 
              href="https://instagram.com/paranormalholiday" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground hover:text-muted-foreground transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="https://facebook.com/paranormalgetaway" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground hover:text-muted-foreground transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a 
              href="https://youtube.com/@RobcoadAdventures" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground hover:text-muted-foreground transition-colors"
            >
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
