
import { useState } from "react";
import { Home, Calendar, ShoppingBag, Phone, Menu, X } from "lucide-react";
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
      {/* Mobile menu button - restored to top left */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-sidebar border border-sidebar-border text-sidebar-foreground shadow-lg md:hidden"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar - restored original sliding behavior */}
      <div className={`
        fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border z-30
        transition-all duration-300 ease-in-out
        ${isOpen ? 'w-64 translate-x-0' : 'w-16 -translate-x-full md:translate-x-0'}
        md:w-16 md:hover:w-64
        flex flex-col
      `}>
        {/* Logo/Brand area */}
        <div className="flex items-center justify-center h-16 border-b border-sidebar-border">
          <div className={`font-bold text-sidebar-foreground transition-all duration-300 ${isOpen || 'md:group-hover:text-lg' ? 'text-lg' : 'text-sm'}`}>
            {isOpen || window.innerWidth >= 768 ? 'PH' : 'P'}
          </div>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 py-4 group">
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
                      group/item
                    `}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon size={20} className="flex-shrink-0" />
                    <span className={`ml-3 transition-all duration-300 ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 md:group-hover:opacity-100 md:group-hover:translate-x-0'} overflow-hidden whitespace-nowrap`}>
                      {item.label}
                    </span>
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
                flex items-center px-3 py-3 rounded-lg transition-all duration-200
                text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground
                ${location.pathname === '/dashboard' ? 'bg-sidebar-accent text-sidebar-accent-foreground' : ''}
              `}
              onClick={() => setIsOpen(false)}
            >
              <div className="w-5 h-5 rounded-full bg-purple-500 flex-shrink-0 flex items-center justify-center text-white text-xs font-bold">
                {user.email?.charAt(0).toUpperCase()}
              </div>
              <span className={`ml-3 transition-all duration-300 ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 md:group-hover:opacity-100 md:group-hover:translate-x-0'} overflow-hidden whitespace-nowrap`}>
                Dashboard
              </span>
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default VerticalSidebar;
