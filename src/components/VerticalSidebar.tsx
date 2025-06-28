
import { useState } from "react";
import { Home, Calendar, ShoppingBag, Phone, Menu, X, Instagram, Facebook, Youtube } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Link, useLocation } from "react-router-dom";

const VerticalSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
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
      {/* Desktop hamburger button - only visible on desktop */}
      <button
        onClick={toggleSidebar}
        className="hidden md:block fixed top-4 left-4 z-50 p-2 text-foreground hover:text-accent-foreground transition-colors"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for when sidebar is open */}
      {isOpen && (
        <div
          className="hidden md:block fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar - only visible on desktop */}
      <div className={`
        hidden md:block fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border z-45
        transition-all duration-300 ease-in-out
        ${isOpen ? 'w-64 translate-x-0' : 'w-0 -translate-x-full'}
        flex flex-col
      `}>
        {/* Navigation items */}
        <nav className="flex-1 py-16">
          <ul className="space-y-2 px-4">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <li key={index}>
                  <Link
                    to={item.path}
                    className={`
                      flex items-center px-4 py-3 rounded-lg transition-all duration-200
                      text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground
                      ${isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground' : ''}
                    `}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon size={20} className="mr-3" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User section */}
        {user && (
          <div className="border-t border-sidebar-border p-4">
            <Link
              to="/dashboard"
              className={`
                flex items-center px-4 py-3 rounded-lg transition-all duration-200
                text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground
                ${location.pathname === '/dashboard' ? 'bg-sidebar-accent text-sidebar-accent-foreground' : ''}
              `}
              onClick={() => setIsOpen(false)}
            >
              <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-white text-sm font-bold mr-3">
                {user.email?.charAt(0).toUpperCase()}
              </div>
              <span>Dashboard</span>
            </Link>
          </div>
        )}

        {/* Social Media section at bottom */}
        <div className="border-t border-sidebar-border p-4">
          <div className="text-sidebar-foreground text-sm font-medium mb-3 tracking-widest">
            SOCIAL MEDIA
          </div>
          <div className="flex space-x-4">
            <a href="#" className="text-sidebar-foreground hover:text-sidebar-accent-foreground transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-sidebar-foreground hover:text-sidebar-accent-foreground transition-colors">
              <Facebook size={20} />
            </a>
            <a href="#" className="text-sidebar-foreground hover:text-sidebar-accent-foreground transition-colors">
              <Youtube size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Vertical text when sidebar is collapsed - only on desktop */}
      {!isOpen && (
        <div className="hidden md:block fixed left-4 top-1/2 transform -translate-y-1/2 z-30">
          <div className="flex flex-col items-center space-y-8">
            <div className="transform -rotate-90 whitespace-nowrap text-sidebar-foreground text-sm font-medium tracking-widest">
              INFO
            </div>
            <div className="transform -rotate-90 whitespace-nowrap text-sidebar-foreground text-sm font-medium tracking-widest">
              SOCIAL MEDIA
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VerticalSidebar;
