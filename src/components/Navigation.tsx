
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Menu } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const isMobile = useIsMobile();

  return (
    <nav className="px-6 py-4 bg-[#403514] border-b border-border">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <img 
            src="/lovable-uploads/d7a7aeda-df0e-44b8-8b75-d9fe2a3475ea.png" 
            alt="Paranormal Holiday Logo" 
            className="h-10 w-10"
          />
          <span className="text-2xl font-bold text-[#E7B008]">
            Paranormal Holiday
          </span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-[#E7B008] hover:text-[#E7B008]/80 transition-colors">
            Home
          </Link>
          <Link to="/contact" className="text-[#E7B008] hover:text-[#E7B008]/80 transition-colors">
            Contact
          </Link>
          <Link to="/login" className="text-[#E7B008] hover:text-[#E7B008]/80 transition-colors">
            Login
          </Link>
          <ThemeToggle />
        </div>

        {/* Mobile Menu */}
        {isMobile && (
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="ghost" size="sm" className="h-9 w-9 px-0 text-[#E7B008] hover:text-[#E7B008]/80 hover:bg-[#E7B008]/10">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Menu</DrawerTitle>
                </DrawerHeader>
                <div className="px-4 pb-4 space-y-4">
                  <DrawerClose asChild>
                    <Link 
                      to="/" 
                      className="block w-full text-left py-2 text-foreground hover:text-muted-foreground transition-colors"
                    >
                      Home
                    </Link>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Link 
                      to="/contact" 
                      className="block w-full text-left py-2 text-foreground hover:text-muted-foreground transition-colors"
                    >
                      Contact
                    </Link>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Link 
                      to="/login" 
                      className="block w-full text-left py-2 text-foreground hover:text-muted-foreground transition-colors"
                    >
                      Login
                    </Link>
                  </DrawerClose>
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
