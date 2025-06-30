
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Calendar, 
  CreditCard, 
  ShoppingCart, 
  Package, 
  Settings,
  UserCheck,
  CalendarCheck,
  ListChecks,
  DollarSign
} from "lucide-react";
import { Link } from "react-router-dom";

const ManagementTools = () => {
  const tools = [
    {
      title: "Customer Management",
      description: "View and manage customer profiles",
      icon: Users,
      href: "/admin/customers",
      color: "text-blue-500"
    },
    {
      title: "Bookings",
      description: "Manage event bookings and reservations",
      icon: Calendar,
      href: "/admin/bookings",
      color: "text-green-500"
    },
    {
      title: "Events",
      description: "View public events page",
      icon: CalendarCheck,
      href: "/events",
      color: "text-purple-500"
    },
    {
      title: "Event Management",
      description: "Create and manage events with itineraries",
      icon: ListChecks,
      href: "/admin/event-management",
      color: "text-orange-500"
    },
    {
      title: "Payment Plans",
      description: "Manage payment plans and pricing",
      icon: CreditCard,
      href: "/admin/payment-plans",
      color: "text-red-500"
    },
    {
      title: "Store Management",
      description: "Manage online store and products",
      icon: ShoppingCart,
      href: "/admin/store",
      color: "text-indigo-500"
    },
    {
      title: "Merchandise",
      description: "Manage product inventory",
      icon: Package,
      href: "/admin/merchandise",
      color: "text-pink-500"
    },
    {
      title: "Waitlist",
      description: "Manage event waitlists",
      icon: UserCheck,
      href: "/admin/waitlist",
      color: "text-teal-500"
    },
    {
      title: "Active Events",
      description: "Monitor active events and registrations",
      icon: CalendarCheck,
      href: "/admin/active-events",
      color: "text-amber-500"
    },
    {
      title: "Stripe Settings",
      description: "Configure payment processing",
      icon: DollarSign,
      href: "/admin/stripe-settings",
      color: "text-emerald-500"
    }
  ];

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-semibold text-foreground mb-6">Management Tools</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tools.map((tool) => (
          <Link key={tool.href} to={tool.href}>
            <Card className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <tool.icon className={`w-5 h-5 ${tool.color}`} />
                  <h3 className="font-medium text-foreground">{tool.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{tool.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ManagementTools;
