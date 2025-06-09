
import { Facebook, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-matt-black border-t border-muted px-6 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-white">© Paranormal Holiday 2025</p>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link to="/privacy" className="text-white hover:text-charcoal transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-white hover:text-charcoal transition-colors">
              Terms & Conditions
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <a href="#" className="text-white hover:text-charcoal transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-white hover:text-charcoal transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-white hover:text-charcoal transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
