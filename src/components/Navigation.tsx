
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";

const Navigation = () => {
  return (
    <nav className="px-6 py-4 bg-background border-b border-border">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <img 
            src="/lovable-uploads/d7a7aeda-df0e-44b8-8b75-d9fe2a3475ea.png" 
            alt="Paranormal Holiday Logo" 
            className="h-10 w-10"
          />
          <span className="text-2xl font-bold text-foreground">
            Paranormal Holiday
          </span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-foreground hover:text-muted-foreground transition-colors">
            Home
          </Link>
          <Link to="/contact" className="text-foreground hover:text-muted-foreground transition-colors">
            Contact
          </Link>
          <Link to="/login" className="text-foreground hover:text-muted-foreground transition-colors">
            Login
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
