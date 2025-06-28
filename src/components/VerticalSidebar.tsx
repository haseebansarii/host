
import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Calendar, Store, Mail, User } from 'lucide-react';

const VerticalSidebar = () => {
  const menuItems = [
    { icon: Home, href: '/', label: 'Home' },
    { icon: Calendar, href: '/events', label: 'Events' },
    { icon: Store, href: '/store', label: 'Store' },
    { icon: Mail, href: '/contact', label: 'Contact' },
    { icon: User, href: '/login', label: 'Login' },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-16 bg-card border-r border-border z-50 flex flex-col items-center py-4 space-y-4">
      {menuItems.map((item) => {
        const IconComponent = item.icon;
        return (
          <Link
            key={item.href}
            to={item.href}
            className="p-3 rounded-lg hover:bg-accent text-foreground hover:text-accent-foreground transition-colors"
            title={item.label}
          >
            <IconComponent className="h-5 w-5" />
          </Link>
        );
      })}
    </div>
  );
};

export default VerticalSidebar;
