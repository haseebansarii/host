
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-matt-black text-ivory py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-[#E7B008]">Paranormal Holiday</h3>
            <p className="text-sm text-ivory/80">
              Discover the world's most haunted destinations with expert guides and immersive experiences.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-[#E7B008]">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/events" className="block text-sm hover:text-[#E7B008] transition-colors">
                Events
              </Link>
              <Link to="/store" className="block text-sm hover:text-[#E7B008] transition-colors">
                Store
              </Link>
              <Link to="/contact" className="block text-sm hover:text-[#E7B008] transition-colors">
                Contact
              </Link>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-[#E7B008]">Legal</h4>
            <div className="space-y-2">
              <Link to="/privacy" className="block text-sm hover:text-[#E7B008] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="block text-sm hover:text-[#E7B008] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-[#E7B008]">Contact Info</h4>
            <div className="space-y-2 text-sm text-ivory/80">
              <p>Email: info@paranormalholiday.com</p>
              <p>Phone: +1 (555) 123-4567</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-ivory/20 mt-8 pt-8 text-center">
          <p className="text-sm text-ivory/60">
            &copy; 2024 Paranormal Holiday. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
