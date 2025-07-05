import { Link, useLocation } from "react-router-dom";
import { 
  Home, 
  Calendar, 
  Store, 
  Phone, 
  LayoutDashboard,
  HelpCircle,
  Instagram,
  Facebook,
  Youtube
} from "lucide-react";
import { cn } from "@/lib/utils";

const DashboardSidebar = () => {
  const location = useLocation();
  
  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, current: location.pathname === '/dashboard' },
    { name: 'Home', href: '/', icon: Home, current: location.pathname === '/' },
    { name: 'Events', href: '/events', icon: Calendar, current: location.pathname === '/events' },
    { name: 'Store', href: '/store', icon: Store, current: location.pathname === '/store' },
    { name: 'Contact', href: '/contact', icon: Phone, current: location.pathname === '/contact' },
  ];

  const socialLinks = [
    { name: 'Instagram', href: 'https://instagram.com/paranormalholiday', icon: Instagram },
    { name: 'Facebook', href: 'https://facebook.com/paranormalgetaway', icon: Facebook },
    { name: 'YouTube', href: 'https://youtube.com/@robcoadadventures', icon: Youtube },
  ];

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
      <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-sidebar px-6 pb-4">
        <div className="flex h-16 shrink-0 items-center">
          <h2 className="text-xl font-bold text-sidebar-foreground">Paranormal Holiday</h2>
        </div>
        
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 flex-col gap-y-7">
            <li>
              <ul role="list" className="-mx-2 space-y-1">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={cn(
                        item.current
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                          : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                        'group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold'
                      )}
                    >
                      <item.icon
                        className={cn(
                          item.current ? 'text-sidebar-accent-foreground' : 'text-sidebar-foreground group-hover:text-sidebar-accent-foreground',
                          'h-6 w-6 shrink-0'
                        )}
                        aria-hidden="true"
                      />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            
            <li className="mt-auto">
              <div className="space-y-4">
                <Link
                  to="/support"
                  className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <HelpCircle className="h-6 w-6 shrink-0 text-sidebar-foreground group-hover:text-sidebar-accent-foreground" aria-hidden="true" />
                  Support
                </Link>
                
                <div className="border-t border-sidebar-border pt-4">
                  <div className="flex space-x-4">
                    {socialLinks.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sidebar-foreground hover:text-sidebar-accent-foreground"
                      >
                        <span className="sr-only">{item.name}</span>
                        <item.icon className="h-5 w-5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default DashboardSidebar;