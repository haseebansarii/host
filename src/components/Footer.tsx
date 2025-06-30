
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-matt-black text-ivory py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white text-left">Paranormal Holiday</h3>
            <p className="text-sm text-ivory/80 text-left">Step into a time capsule at some of the world's most haunted destinations.</p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white text-left">Quick Links</h4>
            <div className="space-y-2 text-left">
              <Link to="/events" className="block text-sm hover:text-[#403514] transition-colors text-left">
                Events
              </Link>
              <Link to="/store" className="block text-sm hover:text-[#403514] transition-colors text-left">
                Store
              </Link>
              <Link to="/contact" className="block text-sm hover:text-[#403514] transition-colors text-left">
                Contact
              </Link>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white text-left">Legal</h4>
            <div className="space-y-2 text-left">
              <Link to="/privacy" className="block text-sm hover:text-[#403514] transition-colors text-left">
                Privacy Policy
              </Link>
              <Link to="/terms" className="block text-sm hover:text-[#403514] transition-colors text-left">
                Terms & Conditions
              </Link>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white text-left">Contact Info</h4>
            <div className="space-y-2 text-sm text-ivory/80 text-left">
              <p className="text-left">Email: rob@athleticahq.com.au</p>
              <p className="text-left">Phone: +61 400 015 030</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-ivory/20 mt-8 pt-8 text-center">
          <p className="text-sm text-ivory/60">© 2025 Paranormal Holiday. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
