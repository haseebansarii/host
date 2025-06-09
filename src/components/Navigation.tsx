
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  return (
    <nav className="px-6 py-4 bg-white border-b border-muted">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <img 
            src="/lovable-uploads/d7a7aeda-df0e-44b8-8b75-d9fe2a3475ea.png" 
            alt="Paranormal Holiday Logo" 
            className="h-10 w-10"
          />
          <span className="text-2xl font-bold text-black">
            Paranormal Holiday
          </span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-charcoal hover:text-black transition-colors">
            Home
          </Link>
          <Link to="/contact" className="text-charcoal hover:text-black transition-colors">
            Contact
          </Link>
          <Link to="/register">
            <Button variant="outline" className="border-charcoal text-charcoal hover:bg-charcoal hover:text-white">
              Register Interest
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
