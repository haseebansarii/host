
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-foreground">Paranormal Holiday</h3>
            <p className="text-muted-foreground">
              Explore the unexplained with expert guides and custom travel experiences.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/events" className="block text-muted-foreground hover:text-foreground transition-colors">
                Events
              </Link>
              <Link to="/store" className="block text-muted-foreground hover:text-foreground transition-colors">
                Store
              </Link>
              <Link to="/contact" className="block text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
            <div className="space-y-2">
              <Link to="/terms" className="block text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link to="/privacy" className="block text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contact Info</h4>
            <p className="text-muted-foreground">
              Email: info@paranormalholiday.com
            </p>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 Paranormal Holiday. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
