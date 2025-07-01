
import { Separator } from "@/components/ui/separator";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 w-full">
      {/* Divider line above footer content */}
      <div className="w-full">
        <Separator className="bg-border dark:bg-border" />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 pt-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-left">Paranormal Holiday</h3>
            <p className="text-gray-300 text-sm text-left">
              Experience the unexplained with expert guides and exclusive access to haunted locations.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 text-left">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/terms" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="/privacy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 text-left">Contact Info</h4>
            <div className="text-sm text-gray-300 space-y-1">
              <p className="text-left">Email: info@paranormalholiday.com</p>
              <p className="text-left">Phone: +61 (0) 123 456 789</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-4 text-center">
          <p className="text-sm text-gray-400">
            © 2025 Paranormal Holiday. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
