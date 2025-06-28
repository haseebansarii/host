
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

  const sidebarBgClass = theme === 'light' 
    ? 'bg-[#FFFFF0] border-r border-gray-200' 
    : 'bg-[#222222] border-r border-gray-700';
    
  const textClass = theme === 'light' 
    ? 'text-gray-800' 
    : 'text-white';
    
  const hoverClass = theme === 'light' 
    ? 'hover:bg-gray-200 hover:text-gray-900' 
    : 'hover:bg-gray-700 hover:text-white';

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className={`md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg ${sidebarBgClass} ${textClass} shadow-lg`}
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

      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full w-16 ${sidebarBgClass} z-30
        transition-all duration-300 ease-in-out
        ${isOpen ? 'w-64' : 'w-16'}
        ${isOpen ? 'md:w-64' : 'md:w-16'}
        flex flex-col
      `}>
        {/* Logo/Brand area */}
        <div className="flex items-center justify-center h-16 border-b border-gray-600">
          <div className={`font-bold ${textClass} transition-all duration-300 ${isOpen ? 'text-lg' : 'text-sm'}`}>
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
                      ${textClass} ${hoverClass}
                      ${isActive ? (theme === 'light' ? 'bg-gray-200 text-gray-900' : 'bg-gray-700 text-white') : ''}
                      group
                    `}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon size={20} className="flex-shrink-0" />
                    <span className={`ml-3 transition-all duration-300 ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'} overflow-hidden whitespace-nowrap`}>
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
          <div className="border-t border-gray-600 p-4">
            <Link
              to="/dashboard"
              className={`
                flex items-center px-3 py-3 rounded-lg transition-all duration-200
                ${textClass} ${hoverClass}
                ${location.pathname === '/dashboard' ? (theme === 'light' ? 'bg-gray-200 text-gray-900' : 'bg-gray-700 text-white') : ''}
              `}
              onClick={() => setIsOpen(false)}
            >
              <div className="w-5 h-5 rounded-full bg-purple-500 flex-shrink-0 flex items-center justify-center text-white text-xs font-bold">
                {user.email?.charAt(0).toUpperCase()}
              </div>
              <span className={`ml-3 transition-all duration-300 ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'} overflow-hidden whitespace-nowrap`}>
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
