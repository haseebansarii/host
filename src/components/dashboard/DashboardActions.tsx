import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, CreditCard, Settings, Mail, Store, Eye, FileText } from "lucide-react";
import { Link } from "react-router-dom";

interface DashboardActionsProps {
  eventId?: number;
  eventTitle?: string;
}

export const DashboardActions = ({ eventId, eventTitle }: DashboardActionsProps) => {
  const actions = [
    {
      title: "View Event Details",
      description: "See complete event information",
      icon: Eye,
      href: `/event-details/${eventId}`,
      color: "text-blue-500"
    },
    {
      title: "Manage Booking",
      description: "View and manage your booking",
      icon: Calendar,
      href: "/dashboard",
      color: "text-green-500"
    },
    {
      title: "Manage Payment Plan",
      description: "View payment schedule & make payments",
      icon: FileText,
      href: "/dashboard",
      color: "text-purple-500"
    },
    {
      title: "Make Extra Payment",
      description: "Pay additional amounts",
      icon: CreditCard,
      href: "/extra-payment",
      color: "text-yellow-500"
    },
    {
      title: "Settings",
      description: "Manage account preferences",
      icon: Settings,
      href: "/settings",
      color: "text-gray-500"
    },
    {
      title: "Contact Support",
      description: "Get help with your booking",
      icon: Mail,
      href: "/contact",
      color: "text-red-500"
    },
    {
      title: "Visit Store",
      description: "Browse paranormal merchandise",
      icon: Store,
      href: "/store",
      color: "text-indigo-500"
    }
  ];

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg text-foreground">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {actions.map((action) => (
            <Link key={action.href} to={action.href}>
              <Button
                variant="outline"
                className="h-auto p-3 flex flex-col items-start space-y-2 text-left hover:bg-muted/50 w-full"
              >
                <div className="flex items-center space-x-2 w-full">
                  <action.icon className={`w-4 h-4 ${action.color}`} />
                  <span className="font-medium text-sm">{action.title}</span>
                </div>
                <span className="text-xs text-muted-foreground">{action.description}</span>
              </Button>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};