import { Link, useLocation } from "react-router-dom";
import { 
  Home, 
  Calendar, 
  Store, 
  Mail, 
  LayoutDashboard,
  Shield,
  Settings,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";

const DashboardSidebar = () => {
  const location = useLocation();
  
  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, current: location.pathname === '/dashboard' },
    { name: 'Home', href: '/', icon: Home, current: location.pathname === '/' },
    { name: 'Events', href: '/events', icon: Calendar, current: location.pathname === '/events' },
    { name: 'Store', href: '/store', icon: Store, current: location.pathname === '/store' },
    { name: 'Personal Details', href: '/personal-details', icon: User, current: location.pathname === '/personal-details' },
    { name: 'Settings', href: '/settings', icon: Settings, current: location.pathname === '/settings' },
    { name: 'Contact', href: '/contact', icon: Mail, current: location.pathname === '/contact' },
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
                      state={item.href !== '/dashboard' && item.href !== '/' ? { from: '/dashboard' } : undefined}
                        className={cn(
                          item.current
                            ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                            : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                          'group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-medium'
                        )}
                    >
                      <item.icon
                        className={cn(
                          item.current ? 'text-sidebar-accent-foreground' : 'text-sidebar-foreground group-hover:text-sidebar-accent-foreground',
                          'h-5 w-5 shrink-0'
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
              <div className="space-y-1">
                <div className="h-px bg-sidebar-border my-2"></div>
                <Link
                  to="/support"
                  className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-medium leading-6 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <Shield className="h-5 w-5 shrink-0 text-sidebar-foreground group-hover:text-sidebar-accent-foreground" aria-hidden="true" />
                  Support
                </Link>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default DashboardSidebar;