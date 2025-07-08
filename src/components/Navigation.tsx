
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { User, LogOut, ShoppingCart, Shield, Moon, Sun, LayoutDashboard, Bell } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const Navigation = () => {
  const isMobile = useIsMobile();
  const { theme, toggleTheme } = useTheme();
  const { user, profile, signOut, isAdmin } = useAuth();
  const [cartItems, setCartItems] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <nav className={`sticky top-0 z-30 w-full bg-background border-b border-border ${isMobile ? 'pl-4 md:pl-6' : 'pl-20'} pr-4 md:pr-6 py-4`}>
      <div className="flex items-center justify-between">
        <Link to="/" className={`flex items-center space-x-3 ${isMobile ? 'ml-12' : 'ml-4 md:ml-0'}`}>
          <img 
            src={theme === 'light' ? "/lovable-uploads/eb67f31f-6229-40de-a5d9-9ea110947060.png" : "/lovable-uploads/a6ca60eb-9151-40fe-b2c9-a6f5e0094778.png"}
            alt="Paranormal Holiday Logo" 
            className="h-8 md:h-10 w-auto object-contain"
          />
        </Link>
        
        {/* Right side - notifications, shopping cart and auth */}
        <div className="flex items-center space-x-2 md:space-x-4">
          {/* Notifications - only show for authenticated users */}
          {user && (
            <Button variant="ghost" size="sm" className="relative hover:bg-muted/50">
              <Bell className="w-4 h-4" />
            </Button>
          )}
          {/* Shopping Cart */}
          <div className="relative">
            <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="relative hover:bg-muted/50">
                  <ShoppingCart className="w-4 h-4" />
                  {cartItems > 0 && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white text-[10px]">
                      {cartItems}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Shopping Cart</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  {cartItems === 0 ? (
                    <p className="text-muted-foreground">Your cart is empty</p>
                  ) : (
                    <div>
                      <p>Cart functionality will be implemented here</p>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="max-w-[150px] truncate">
                  <User className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="truncate">{profile?.full_name || user.email}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem asChild>
                  <Link to="/dashboard" className="flex items-center">
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/admin">
                        <Shield className="w-4 h-4 mr-2" />
                        Admin Dashboard
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={toggleTheme}>
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 mr-2" />
                  ) : (
                    <Moon className="w-4 h-4 mr-2" />
                  )}
                  {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="hover:bg-muted/50 hover:text-red-600 focus:bg-muted/50 focus:text-red-600 data-[highlighted]:bg-muted/50 data-[highlighted]:text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center space-x-2">
              <Button 
                asChild 
                variant="ghost" 
                size="sm"
                className="border border-[#403514] hover:bg-[#403514] hover:text-white transition-colors"
              >
                <Link to="/login">Login</Link>
              </Button>
              
              {/* Theme toggle for non-logged in users on desktop */}
              {!isMobile && (
                <Button variant="ghost" size="sm" onClick={toggleTheme}>
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 mr-2" />
                  ) : (
                    <Moon className="w-4 h-4 mr-2" />
                  )}
                  {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
