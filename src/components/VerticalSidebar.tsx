
import { useState } from "react";
import { Home, Calendar, ShoppingBag, Phone, Menu, X, Instagram, Facebook, Youtube } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/components/ThemeProvider";
import { Link, useLocation } from "react-router-dom";

const VerticalSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const { theme } = useTheme();
  const location = useLocation();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Calendar, label: "Events", path: "/events" },
    { icon: ShoppingBag, label: "Store", path: "/store" },
    { icon: Phone, label: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-sidebar border border-sidebar-border text-sidebar-foreground shadow-lg md:hidden"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Desktop hamburger button */}
      <button
        onClick={toggleSidebar}
        className="hidden md:block fixed top-4 left-4 z-50 p-2 rounded-lg bg-sidebar border border-sidebar-border text-sidebar-foreground shadow-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border z-30
        transition-all duration-300 ease-in-out
        ${isOpen ? 'w-64 translate-x-0' : 'w-16 -translate-x-full md:translate-x-0'}
        flex flex-col
      `}>
        {/* Logo/Brand area */}
        <div className="flex items-center justify-center h-16 border-b border-sidebar-border">
          <div className="font-bold text-sidebar-foreground text-lg">
            {isOpen ? 'PH' : 'P'}
          </div>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 py-4">
          <ul className="space-y-2 px-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <li key={index}>
                  <Link
                    to={item.path}
                    className={`
                      flex items-center px-3 py-3 rounded-lg transition-all duration-200
                      text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground
                      ${isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground' : ''}
                    `}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon size={20} className="flex-shrink-0" />
                    {isOpen && (
                      <span className="ml-3 overflow-hidden whitespace-nowrap">
                        {item.label}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Vertical text in center */}
        {!isOpen && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap">
            <div className="text-sidebar-foreground text-sm font-medium tracking-widest">
              INFO
            </div>
          </div>
        )}

        {/* User section */}
        {user && (
          <div className="border-t border-sidebar-border p-4">
            <Link
              to="/dashboard"
              className={`
                flex items-center px-3 py-3 rounded-lg transition-all duration-200
                text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground
                ${location.pathname === '/dashboard' ? 'bg-sidebar-accent text-sidebar-accent-foreground' : ''}
              `}
              onClick={() => setIsOpen(false)}
            >
              <div className="w-5 h-5 rounded-full bg-purple-500 flex-shrink-0 flex items-center justify-center text-white text-xs font-bold">
                {user.email?.charAt(0).toUpperCase()}
              </div>
              {isOpen && (
                <span className="ml-3 overflow-hidden whitespace-nowrap">
                  Dashboard
                </span>
              )}
            </Link>
          </div>
        )}

        {/* Social Media section at bottom */}
        <div className="border-t border-sidebar-border p-4">
          {!isOpen && (
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 -rotate-90 whitespace-nowrap">
              <div className="text-sidebar-foreground text-sm font-medium tracking-widest">
                SOCIAL MEDIA
              </div>
            </div>
          )}
          {isOpen && (
            <div>
              <div className="text-sidebar-foreground text-sm font-medium mb-3 tracking-widest">
                SOCIAL MEDIA
              </div>
              <div className="flex space-x-3">
                <a href="#" className="text-sidebar-foreground hover:text-sidebar-accent-foreground transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="text-sidebar-foreground hover:text-sidebar-accent-foreground transition-colors">
                  <Facebook size={18} />
                </a>
                <a href="#" className="text-sidebar-foreground hover:text-sidebar-accent-foreground transition-colors">
                  <Youtube size={18} />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default VerticalSidebar;
