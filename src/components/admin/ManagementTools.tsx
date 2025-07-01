
import { Card, CardContent } from "@/components/ui/card";
import { CalendarCheck, ShoppingCart, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";

const ManagementTools = () => {
  const tools = [
    {
      title: "Bookings",
      description: "Manage event bookings and reservations",
      icon: CalendarCheck,
      href: "/admin/bookings",
      color: "text-green-500"
    },
    {
      title: "Store Management",
      description: "Manage online store and products",
      icon: ShoppingCart,
      href: "/admin/store",
      color: "text-indigo-500"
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
      <div className="flex items-center space-x-2 mb-6">
        <div className="w-6 h-6 text-primary">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h2 className="text-2xl font-semibold text-foreground text-left">Management Tools</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <Link key={tool.href} to={tool.href}>
            <Card className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <tool.icon className={`w-5 h-5 ${tool.color}`} />
                  <h3 className="font-medium text-foreground text-left">{tool.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground text-left">{tool.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ManagementTools;
