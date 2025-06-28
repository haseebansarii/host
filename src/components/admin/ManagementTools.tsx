
import { Card, CardContent } from "@/components/ui/card";
import { Users, Calendar, ExternalLink, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ManagementTools = () => {
  return (
    <div className="grid md:grid-cols-2 gap-6 mb-8">
      <Link to="/admin/customers">
        <Card className="bg-card border-border animate-fade-in-up hover:bg-muted/30 transition-colors cursor-pointer group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Users className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Member Management</h3>
                  <p className="text-muted-foreground">View and manage all customer accounts</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>

      <Link to="/admin/event-management">
        <Card className="bg-card border-border animate-fade-in-up hover:bg-muted/30 transition-colors cursor-pointer group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Calendar className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Event Management</h3>
                  <p className="text-muted-foreground">Create events with detailed itineraries</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
};

export default ManagementTools;
