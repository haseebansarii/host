
import React from 'react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';

const Navigation = () => {
  return (
    <nav className="bg-background border-b border-border p-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-foreground">
          Paranormal Holiday
        </Link>
        
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/events" className="text-foreground hover:text-primary transition-colors">
            Events
          </Link>
          <Link to="/store" className="text-foreground hover:text-primary transition-colors">
            Store
          </Link>
          <Link to="/contact" className="text-foreground hover:text-primary transition-colors">
            Contact
          </Link>
          <Link to="/login" className="text-foreground hover:text-primary transition-colors">
            Login
          </Link>
        </div>
        
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navigation;
