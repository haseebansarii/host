
import { useState } from "react";
import { Menu, Instagram, Facebook, Youtube, Home, Calendar, Store, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger, DrawerClose } from "@/components/ui/drawer";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useIsMobile } from "@/hooks/use-mobile";

const VerticalSidebar = () => {
  const { user, signOut } = useAuth();
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    setIsOpen(false);
  };

  const menuItems = [
    { label: "Home", icon: Home, path: "/" },
    { label: "Events", icon: Calendar, path: "/events" },
    { label: "Store", icon: Store, path: "/store" },
    { label: "Contact", icon: Phone, path: "/contact" },
  ];

  const MenuContent = ({ onClose }: { onClose: () => void }) => (
    <div className="flex flex-col space-y-4 mt-8">
      {menuItems.map((item) => (
        <Link 
          key={item.label}
          to={item.path} 
          onClick={onClose} 
          className="text-foreground hover:text-[#403514] transition-colors py-2 text-lg flex items-center gap-3"
        >
          <item.icon className="w-5 h-5" />
          {item.label}
        </Link>
      ))}
      
      <div className="border-t border-border pt-4">
        {user ? (
          <>
            <Link 
              to="/dashboard" 
              onClick={onClose} 
              className="text-foreground hover:text-[#403514] transition-colors py-2 text-lg block"
            >
              Dashboard
            </Link>
            <button 
              onClick={handleSignOut} 
              className="text-foreground hover:text-[#403514] transition-colors py-2 text-lg text-left w-full"
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link 
              to="/login?tab=login" 
              onClick={onClose} 
              className="text-foreground hover:text-[#403514] transition-colors py-2 text-lg block border border-[#403514] rounded px-3 py-2 text-center"
            >
              Login
            </Link>
            <Link 
              to="/login?tab=register" 
              onClick={onClose} 
              className="text-foreground hover:bg-[#403514] hover:text-white transition-colors py-2 text-lg block font-normal border border-[#403514] rounded px-3 py-2 text-center mt-2"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerTrigger asChild>
          <Button 
            variant="ghost" 
            size="sm" 
            className="fixed left-4 top-4 z-50 h-12 w-12 p-0 hover:bg-[#403514] text-zinc-600 hover:text-white transition-colors"
          >
            <Menu className="h-7 w-7" />
          </Button>
        </DrawerTrigger>
        <DrawerContent className="light:bg-ivory dark:bg-matt-black border-[#403514]/20 h-[80vh]">
          <DrawerHeader className="flex items-center justify-between">
            <DrawerTitle className="light:text-black dark:text-white text-xl">Menu</DrawerTitle>
            <DrawerClose asChild>
              <Button variant="ghost" size="sm" className="light:text-black dark:text-white hover:text-[#403514]">
                <X className="h-5 w-5" />
              </Button>
            </DrawerClose>
          </DrawerHeader>
          <div className="px-6 pb-6">
            <MenuContent onClose={() => setIsOpen(false)} />
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <div className="fixed left-0 top-0 h-full w-16 light:bg-ivory dark:bg-matt-black border-r border-border z-50 flex flex-col items-center py-6">
      {/* Hamburger Menu */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-12 w-12 p-0 hover:bg-[#403514] text-zinc-600 hover:text-white transition-colors"
          >
            <Menu className="h-7 w-7" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80 light:bg-ivory dark:bg-matt-black border-[#403514]/20">
          <SheetHeader>
            <SheetTitle className="light:text-black dark:text-white text-xl">Menu</SheetTitle>
          </SheetHeader>
          <MenuContent onClose={() => setIsOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Vertical Labels */}
      <div className="flex-1 flex flex-col justify-center items-center space-y-8">
        <div className="writing-mode-vertical text-xs text-muted-foreground tracking-widest">
          <span className="transform rotate-180" style={{
            writingMode: 'vertical-rl',
            textOrientation: 'mixed'
          }}>
            INFO
          </span>
        </div>
        <div className="writing-mode-vertical text-xs text-muted-foreground tracking-widest">
          <span className="transform rotate-180" style={{
            writingMode: 'vertical-rl',
            textOrientation: 'mixed'
          }}>
            SOCIAL MEDIA
          </span>
        </div>
      </div>

      {/* Social Media Icons */}
      <div className="flex flex-col space-y-4">
        <a 
          href="https://instagram.com/paranormalholiday" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-muted-foreground hover:text-[#403514] transition-colors" 
          title="@paranormalholiday"
        >
          <Instagram className="w-5 h-5" />
        </a>
        <a 
          href="https://facebook.com/paranormalgetaway" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-muted-foreground hover:text-[#403514] transition-colors" 
          title="@paranormalgetaway"
        >
          <Facebook className="w-5 h-5" />
        </a>
        <a 
          href="https://youtube.com/@robcoadadventures" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-muted-foreground hover:text-[#403514] transition-colors" 
          title="@robcoadadventures"
        >
          <Youtube className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
};

export default VerticalSidebar;
