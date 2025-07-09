import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { History, Search, Users, Calendar, UserCheck, Send } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface PushNotification {
  id: string;
  title: string;
  message: string;
  recipient_type: string;
  event_id: string | null;
  total_sent: number;
  success_count: number;
  failure_count: number;
  sent_at: string;
  profiles: {
    full_name: string;
  } | null;
  events: {
    title: string;
  } | null;
}

export const PushNotificationHistory = () => {
  const [notifications, setNotifications] = useState<PushNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('push_notifications')
        .select(`
          *,
          profiles:sent_by (full_name),
          events:event_id (title)
        `)
        .order('sent_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setNotifications(data || []);
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredNotifications = notifications.filter(notification =>
    notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    notification.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRecipientIcon = (type: string) => {
    switch (type) {
      case 'all':
        return <Users className="w-4 h-4" />;
      case 'event':
        return <Calendar className="w-4 h-4" />;
      case 'specific':
        return <UserCheck className="w-4 h-4" />;
      default:
        return <Send className="w-4 h-4" />;
    }
  };

  const getRecipientLabel = (notification: PushNotification) => {
    switch (notification.recipient_type) {
      case 'all':
        return 'All Users';
      case 'event':
        return notification.events?.title || 'Event Attendees';
      case 'specific':
        return `${notification.total_sent} Selected Users`;
      default:
        return 'Unknown';
    }
  };

  const getSuccessRate = (notification: PushNotification) => {
    if (notification.total_sent === 0) return 0;
    return Math.round((notification.success_count / notification.total_sent) * 100);
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <History className="w-5 h-5 mr-2" />
            Notification History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            Loading notification history...
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <History className="w-5 h-5 mr-2" />
          Notification History
        </CardTitle>
        <div className="flex items-center space-x-2 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search notifications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={loadNotifications} variant="outline">
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            {searchTerm ? 'No notifications match your search.' : 'No notifications sent yet.'}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className="border rounded-lg p-4 space-y-3 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm">{notification.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {notification.message}
                    </p>
                  </div>
                  <Badge variant={getSuccessRate(notification) >= 90 ? "default" : "secondary"}>
                    {getSuccessRate(notification)}% delivered
                  </Badge>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      {getRecipientIcon(notification.recipient_type)}
                      <span>{getRecipientLabel(notification)}</span>
                    </div>
                    <span>•</span>
                    <span>Sent by {notification.profiles?.full_name || 'Unknown'}</span>
                  </div>
                  <span>{formatDistanceToNow(new Date(notification.sent_at), { addSuffix: true })}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex space-x-4">
                    <span className="text-green-600">
                      ✓ {notification.success_count} delivered
                    </span>
                    {notification.failure_count > 0 && (
                      <span className="text-red-600">
                        ✗ {notification.failure_count} failed
                      </span>
                    )}
                  </div>
                  <span className="text-muted-foreground">
                    Total: {notification.total_sent}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};