
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { ThemeToggle } from "./ThemeToggle";
import { Menu, LogOut, Settings, ChevronDown, User, ShoppingCart } from "lucide-react";
import { useTheme } from "next-themes";

const Navigation = () => {
  const {
    user,
    profile,
    signOut,
    isAdmin
  } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { theme, resolvedTheme } = useTheme();
  const [logoLoaded, setLogoLoaded] = useState(false);

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const getInitials = (name: string | null) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getFirstName = (name: string | null) => {
    if (!name) return 'User';
    return name.split(' ')[0];
  };

  // Determine which logo to use based on resolved theme
  const logoSrc = resolvedTheme === 'dark' 
    ? "/lovable-uploads/9f1ea1de-032d-4f70-90be-e6e58d304cb7.png" 
    : "/lovable-uploads/a7ecf5df-b712-4888-b62c-2a4ace6f004b.png";

  // Preload both logos and handle loading state
  useEffect(() => {
    const preloadImages = () => {
      const darkLogo = new Image();
      const lightLogo = new Image();
      
      let loadedCount = 0;
      const handleLoad = () => {
        loadedCount++;
        if (loadedCount === 2) {
          setLogoLoaded(true);
        }
      };

      darkLogo.onload = handleLoad;
      lightLogo.onload = handleLoad;
      darkLogo.onerror = handleLoad; // Handle errors gracefully
      lightLogo.onerror = handleLoad;

      darkLogo.src = "/lovable-uploads/9f1ea1de-032d-4f70-90be-e6e58d304cb7.png";
      lightLogo.src = "/lovable-uploads/a7ecf5df-b712-4888-b62c-2a4ace6f004b.png";
    };

    preloadImages();
  }, []);

  const navItems = [{
    name: 'Home',
    href: '/'
  }, {
    name: 'Events',
    href: '/events'
  }, {
    name: 'Store',
    href: '/store'
  }, {
    name: 'Contact',
    href: '/contact'
  }];

  return (
    <header className="w-full bg-sidebar border-b border-border sticky top-0 z-50">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side - Logo */}
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-3">
              <div className="relative w-8 h-8 flex items-center justify-center">
                {logoLoaded ? (
                  <img 
                    src={logoSrc}
                    alt="Logo" 
                    className="w-8 h-8 object-contain transition-all duration-300 ease-in-out"
                    key={logoSrc} // Force re-render when src changes
                  />
                ) : (
                  <div className="w-8 h-8 bg-muted animate-pulse rounded" />
                )}
              </div>
            </Link>
          </div>

          {/* Desktop Navigation - Hidden on mobile */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(item => (
              <Link key={item.name} to={item.href} className="text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors">
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right side - Cart, Profile or Auth buttons */}
          <div className="flex items-center space-x-4">
            {/* Cart Icon */}
            <Link to="/store">
              <Button variant="ghost" size="sm" className="text-sidebar-foreground hover:bg-sidebar-accent">
                <ShoppingCart className="h-5 w-5" />
              </Button>
            </Link>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-10 px-3 rounded-lg flex items-center space-x-2 hover:bg-sidebar-accent/50 transition-colors">
                    <ChevronDown className="h-4 w-4 text-sidebar-foreground/70" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64 bg-sidebar border-border z-50 p-0" align="end">
                  <div className="p-4 border-b border-border">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
                          {getInitials(profile?.full_name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-sidebar-foreground">
                          Hello {getFirstName(profile?.full_name)}
                        </p>
                        <p className="text-xs text-sidebar-foreground/60 truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="py-1">
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard" className="flex items-center px-4 py-2 text-sm cursor-pointer text-sidebar-foreground hover:bg-sidebar-accent">
                        <User className="mr-3 h-4 w-4" />
                        <span>Member Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                    {isAdmin && (
                      <DropdownMenuItem asChild>
                        <Link to="/admin" className="flex items-center px-4 py-2 text-sm cursor-pointer text-sidebar-foreground hover:bg-sidebar-accent">
                          <Settings className="mr-3 h-4 w-4" />
                          <span>Admin Dashboard</span>
                        </Link>
                      </DropdownMenuItem>
                    )}
                  </div>
                  
                  <div className="px-4 py-2 border-t border-border">
                    <ThemeToggle />
                  </div>
                  
                  <div className="py-1">
                    <DropdownMenuItem onClick={handleLogout} className="flex items-center px-4 py-2 text-sm cursor-pointer text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 focus:text-red-600 focus:bg-red-50 dark:focus:bg-red-950/20">
                      <LogOut className="mr-3 h-4 w-4" />
                      <span>Logout</span>
                    </DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="text-sidebar-foreground hover:bg-sidebar-accent">
                    Login
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="sm" className="text-sidebar-foreground">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-sidebar">
                <nav className="flex flex-col space-y-4 mt-4">
                  {navItems.map(item => (
                    <Link key={item.name} to={item.href} className="text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors" onClick={() => setIsOpen(false)}>
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
