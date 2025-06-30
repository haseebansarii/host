
import { Card, CardContent } from "@/components/ui/card";
import { Users, Calendar, CreditCard, FileText, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const AdminStats = () => {
  // Fetch waitlist count
  const { data: waitlistCount = 0 } = useQuery({
    queryKey: ['waitlist-count'],
    queryFn: async () => {
      const { count } = await supabase
        .from('waitlist_submissions')
        .select('*', { count: 'exact', head: true });
      return count || 0;
    }
  });

  // Fetch events count
  const { data: eventsCount = 0 } = useQuery({
    queryKey: ['events-count'],
    queryFn: async () => {
      const { count } = await supabase
        .from('events')
        .select('*', { count: 'exact', head: true });
      return count || 0;
    }
  });

  // Fetch profiles count for member management
  const { data: membersCount = 0 } = useQuery({
    queryKey: ['members-count'],
    queryFn: async () => {
      const { count } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true });
      return count || 0;
    }
  });

  // Payment plans count (hardcoded as 0 since not launched yet)
  const paymentPlansCount = 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <Link to="/admin/customers">
        <Card className="bg-card border-border animate-slide-in hover:bg-muted/30 transition-colors cursor-pointer group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Member Management</p>
                <p className="text-2xl font-bold text-foreground">{membersCount}</p>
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
                <p className="text-2xl font-bold text-foreground">{eventsCount}</p>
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
                <p className="text-2xl font-bold text-foreground">{paymentPlansCount}</p>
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
                <p className="text-2xl font-bold text-foreground">{waitlistCount}</p>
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
