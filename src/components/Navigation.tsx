
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Menu } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useTheme } from "@/components/ThemeProvider";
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
  const { theme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 px-6 py-6 bg-background border-b border-border">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <img 
            src={theme === 'light' ? "/lovable-uploads/eb67f31f-6229-40de-a5d9-9ea110947060.png" : "/lovable-uploads/a6ca60eb-9151-40fe-b2c9-a6f5e0094778.png"}
            alt="Paranormal Holiday Logo" 
            className="h-12 w-auto"
          />
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-foreground hover:text-[#E7B008] transition-colors">
            Home
          </Link>
          <Link to="/events" className="text-foreground hover:text-[#E7B008] transition-colors">
            Events
          </Link>
          <Link to="/contact" className="text-foreground hover:text-[#E7B008] transition-colors">
            Contact
          </Link>
          <Link to="/login" className="text-foreground hover:text-[#E7B008] transition-colors">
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
                <Button variant="ghost" size="sm" className="h-12 w-12 px-0 text-foreground hover:text-foreground/80 hover:bg-foreground/10">
                  <Menu className="h-7 w-7" />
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
                      className="block w-full text-left py-2 text-foreground hover:text-[#E7B008] transition-colors"
                    >
                      Home
                    </Link>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Link 
                      to="/events" 
                      className="block w-full text-left py-2 text-foreground hover:text-[#E7B008] transition-colors"
                    >
                      Events
                    </Link>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Link 
                      to="/contact" 
                      className="block w-full text-left py-2 text-foreground hover:text-[#E7B008] transition-colors"
                    >
                      Contact
                    </Link>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Link 
                      to="/login" 
                      className="block w-full text-left py-2 text-foreground hover:text-[#E7B008] transition-colors"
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
