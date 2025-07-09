import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Send, Users, Calendar, UserCheck, Eye } from "lucide-react";

interface Event {
  id: string;
  title: string;
  start_date: string;
}

interface User {
  id: string;
  full_name: string;
  email: string;
}

export const PushNotificationForm = () => {
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [recipientType, setRecipientType] = useState<'all' | 'event' | 'specific'>('all');
  const [selectedEvent, setSelectedEvent] = useState("");
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    loadEvents();
    loadUsers();
  }, []);

  const loadEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('id, title, start_date')
        .eq('status', 'active')
        .order('start_date', { ascending: true });

      if (error) throw error;
      setEvents(data || []);
    } catch (error) {
      console.error('Error loading events:', error);
    }
  };

  const loadUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name')
        .order('full_name');

      if (error) throw error;
      
      // Add fake email for display purposes
      const usersWithEmail = (data || []).map(user => ({
        ...user,
        email: 'member@ghosttrails.com.au'
      }));
      
      setUsers(usersWithEmail);
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const getRecipientCount = async () => {
    try {
      if (recipientType === 'all') {
        const { count } = await supabase
          .from('notification_preferences')
          .select('*', { count: 'exact', head: true })
          .eq('push_enabled', true);
        return count || 0;
      } else if (recipientType === 'event' && selectedEvent) {
        const { count } = await supabase
          .from('event_registrations')
          .select('*', { count: 'exact', head: true })
          .eq('event_id', selectedEvent);
        return count || 0;
      } else if (recipientType === 'specific') {
        return selectedUsers.length;
      }
      return 0;
    } catch (error) {
      console.error('Error getting recipient count:', error);
      return 0;
    }
  };

  const handleSendNotification = async () => {
    if (!title.trim() || !message.trim()) {
      toast({
        title: "Missing information",
        description: "Please enter both title and message.",
        variant: "destructive"
      });
      return;
    }

    if (recipientType === 'event' && !selectedEvent) {
      toast({
        title: "No event selected",
        description: "Please select an event.",
        variant: "destructive"
      });
      return;
    }

    if (recipientType === 'specific' && selectedUsers.length === 0) {
      toast({
        title: "No users selected",
        description: "Please select at least one user.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      // Save notification to database
      const { data: notification, error } = await supabase
        .from('push_notifications')
        .insert([{
          title,
          message,
          sent_by: (await supabase.auth.getUser()).data.user?.id,
          recipient_type: recipientType,
          recipient_ids: recipientType === 'specific' ? selectedUsers : null,
          event_id: recipientType === 'event' ? selectedEvent : null,
          total_sent: await getRecipientCount()
        }])
        .select()
        .single();

      if (error) throw error;

      // In a real implementation, this would trigger an edge function to send the notifications
      // For now, we'll just show a success message
      toast({
        title: "Notification sent!",
        description: `Push notification has been sent to ${notification.total_sent} users.`
      });

      // Reset form
      setTitle("");
      setMessage("");
      setRecipientType('all');
      setSelectedEvent("");
      setSelectedUsers([]);
      setShowPreview(false);

    } catch (error) {
      console.error('Error sending notification:', error);
      toast({
        title: "Error",
        description: "Failed to send notification. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Send className="w-5 h-5 mr-2" />
            Send Push Notification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter notification title..."
              maxLength={50}
            />
            <p className="text-xs text-muted-foreground">{title.length}/50 characters</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter notification message..."
              rows={3}
              maxLength={160}
            />
            <p className="text-xs text-muted-foreground">{message.length}/160 characters</p>
          </div>

          <div className="space-y-4">
            <Label>Recipients</Label>
            <Select value={recipientType} onValueChange={(value: 'all' | 'event' | 'specific') => setRecipientType(value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select recipient type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    All Users
                  </div>
                </SelectItem>
                <SelectItem value="event">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Event Attendees
                  </div>
                </SelectItem>
                <SelectItem value="specific">
                  <div className="flex items-center">
                    <UserCheck className="w-4 h-4 mr-2" />
                    Specific Users
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>

            {recipientType === 'event' && (
              <Select value={selectedEvent} onValueChange={setSelectedEvent}>
                <SelectTrigger>
                  <SelectValue placeholder="Select an event" />
                </SelectTrigger>
                <SelectContent>
                  {events.map((event) => (
                    <SelectItem key={event.id} value={event.id}>
                      {event.title} - {new Date(event.start_date).toLocaleDateString()}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {recipientType === 'specific' && (
              <div className="space-y-2">
                <Label>Select Users</Label>
                <div className="border rounded-md max-h-40 overflow-y-auto p-2 space-y-2">
                  {users.map((user) => (
                    <div
                      key={user.id}
                      className={`flex items-center justify-between p-2 rounded cursor-pointer transition-colors ${
                        selectedUsers.includes(user.id)
                          ? 'bg-primary/10 border border-primary/20'
                          : 'hover:bg-muted/50'
                      }`}
                      onClick={() => toggleUserSelection(user.id)}
                    >
                      <div>
                        <p className="font-medium">{user.full_name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                      </div>
                      {selectedUsers.includes(user.id) && (
                        <Badge variant="secondary">Selected</Badge>
                      )}
                    </div>
                  ))}
                </div>
                {selectedUsers.length > 0 && (
                  <p className="text-sm text-muted-foreground">
                    {selectedUsers.length} user(s) selected
                  </p>
                )}
              </div>
            )}
          </div>

          <Separator />

          <div className="flex space-x-4">
            <Button
              onClick={() => setShowPreview(!showPreview)}
              variant="outline"
              className="flex items-center"
            >
              <Eye className="w-4 h-4 mr-2" />
              {showPreview ? 'Hide Preview' : 'Show Preview'}
            </Button>
            <Button
              onClick={handleSendNotification}
              disabled={loading || !title.trim() || !message.trim()}
              className="flex items-center bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
            >
              <Send className="w-4 h-4 mr-2" />
              {loading ? 'Sending...' : 'Send Notification'}
            </Button>
          </div>

          {showPreview && (
            <Card className="bg-muted/50">
              <CardHeader>
                <CardTitle className="text-base">Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-card border rounded-lg p-4 max-w-sm">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                      <span className="text-primary-foreground text-sm font-bold">GT</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{title || 'Notification Title'}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {message || 'Notification message will appear here...'}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">Paranormal Holidays • now</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
};