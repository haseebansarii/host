
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  return (
    <nav className="px-6 py-4 bg-slate-900/80 backdrop-blur-sm border-b border-slate-800">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-orange-500">
          Paranormal Holiday
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-slate-300 hover:text-orange-500 transition-colors">
            Home
          </Link>
          <Link to="/contact" className="text-slate-300 hover:text-orange-500 transition-colors">
            Contact
          </Link>
          <Link to="/register">
            <Button variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white">
              Register Interest
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
