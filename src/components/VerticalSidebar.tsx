
import { useState } from "react";
import { Menu, Instagram, Twitter, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const VerticalSidebar = () => {
  const { user, signOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    setIsOpen(false);
  };

  return (
    <div className="fixed left-0 top-0 h-full w-16 bg-matt-black border-r border-border z-50 flex flex-col items-center py-6">
      {/* Hamburger Menu */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="sm" className="h-10 w-10 p-0 text-[#E7B008] hover:text-[#E7B008]/80 hover:bg-[#E7B008]/10">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80 bg-matt-black border-[#E7B008]/20">
          <SheetHeader>
            <SheetTitle className="text-[#E7B008] text-xl">Menu</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col space-y-4 mt-8">
            <Link 
              to="/" 
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:text-[#E7B008] transition-colors py-2 text-lg"
            >
              Home
            </Link>
            <Link 
              to="/events" 
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:text-[#E7B008] transition-colors py-2 text-lg"
            >
              Events
            </Link>
            <Link 
              to="/store" 
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:text-[#E7B008] transition-colors py-2 text-lg"
            >
              Store
            </Link>
            <Link 
              to="/contact" 
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:text-[#E7B008] transition-colors py-2 text-lg"
            >
              Contact
            </Link>
            
            <div className="border-t border-border pt-4">
              {user ? (
                <>
                  <Link 
                    to="/dashboard" 
                    onClick={() => setIsOpen(false)}
                    className="text-foreground hover:text-[#E7B008] transition-colors py-2 text-lg block"
                  >
                    Dashboard
                  </Link>
                  <button 
                    onClick={handleSignOut}
                    className="text-foreground hover:text-[#E7B008] transition-colors py-2 text-lg text-left w-full"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/login" 
                    onClick={() => setIsOpen(false)}
                    className="text-foreground hover:text-[#E7B008] transition-colors py-2 text-lg block"
                  >
                    Login
                  </Link>
                  <Link 
                    to="/login" 
                    onClick={() => setIsOpen(false)}
                    className="text-[#E7B008] hover:text-[#E7B008]/80 transition-colors py-2 text-lg block font-semibold"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Vertical Labels */}
      <div className="flex-1 flex flex-col justify-center items-center space-y-8">
        <div className="writing-mode-vertical text-xs text-muted-foreground tracking-widest">
          <span className="transform rotate-180" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
            SOCIAL MEDIA
          </span>
        </div>
        <div className="writing-mode-vertical text-xs text-muted-foreground tracking-widest">
          <span className="transform rotate-180" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
            INFO
          </span>
        </div>
      </div>

      {/* Social Media Icons */}
      <div className="flex flex-col space-y-4">
        <a 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-[#E7B008] transition-colors"
        >
          <Instagram className="w-5 h-5" />
        </a>
        <a 
          href="https://twitter.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-[#E7B008] transition-colors"
        >
          <Twitter className="w-5 h-5" />
        </a>
        <a 
          href="https://facebook.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-[#E7B008] transition-colors"
        >
          <Facebook className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
};

export default VerticalSidebar;
