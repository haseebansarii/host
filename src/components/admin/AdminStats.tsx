
import { Card, CardContent } from "@/components/ui/card";
import { Users, Calendar, CreditCard, FileText, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const AdminStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <Link to="/admin/customers">
        <Card className="bg-card border-border animate-slide-in hover:bg-muted/30 transition-colors cursor-pointer group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Member Management</p>
                <p className="text-2xl font-bold text-foreground">156</p>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-8 h-8 text-primary" />
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
      
      <Link to="/admin/event-management">
        <Card className="bg-card border-border animate-slide-in animate-delay-200 hover:bg-muted/30 transition-colors cursor-pointer group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Events</p>
                <p className="text-2xl font-bold text-foreground">12</p>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-8 h-8 text-primary" />
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
      
      <Link to="/admin/payment-plans">
        <Card className="bg-card border-border animate-slide-in animate-delay-400 hover:bg-muted/30 transition-colors cursor-pointer group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Payment Plans</p>
                <p className="text-2xl font-bold text-foreground">8</p>
              </div>
              <div className="flex items-center space-x-2">
                <CreditCard className="w-8 h-8 text-primary" />
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>

      <Link to="/admin/waitlist">
        <Card className="bg-card border-border animate-slide-in animate-delay-600 hover:bg-muted/30 transition-colors cursor-pointer group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Waitlist</p>
                <p className="text-2xl font-bold text-foreground">24</p>
              </div>
              <div className="flex items-center space-x-2">
                <FileText className="w-8 h-8 text-primary" />
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
};

export default AdminStats;
