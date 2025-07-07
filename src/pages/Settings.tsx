import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { ArrowLeft, Bell, Shield, Trash2, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const Settings = () => {
  const { profile } = useAuth();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [eventComments, setEventComments] = useState(true);
  const [eventReminders, setEventReminders] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [mentionsTags, setMentionsTags] = useState(true);
  const [eventChanges, setEventChanges] = useState(true);
  const [pollVotes, setPollVotes] = useState(false);
  const [reactionComments, setReactionComments] = useState(true);

  const firstName = profile?.full_name?.split(' ')[0] || 'User';

  const handleDeactivateAccount = () => {
    // Handle account deactivation logic here
    console.log("Account deactivation requested");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardSidebar />
      <div className="lg:pl-72">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-8 animate-fade-in-up">
              <Link to="/dashboard" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
                <p className="text-muted-foreground">Manage your account preferences and security settings</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Notification Preferences */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="w-5 h-5 mr-2" />
                    Notification Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="email-notifications">Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive email updates about your bookings and events
                      </p>
                    </div>
                    <Switch
                      id="email-notifications"
                      checked={emailNotifications}
                      onCheckedChange={setEmailNotifications}
                      className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="event-comments">Event Comments</Label>
                      <p className="text-sm text-muted-foreground">
                        Get notified when someone replies to or comments on events you're attending
                      </p>
                    </div>
                    <Switch
                      id="event-comments"
                      checked={eventComments}
                      onCheckedChange={setEventComments}
                      className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="event-reminders">Event Reminders</Label>
                      <p className="text-sm text-muted-foreground">
                        Get reminders 24 hours before your paranormal adventures
                      </p>
                    </div>
                    <Switch
                      id="event-reminders"
                      checked={eventReminders}
                      onCheckedChange={setEventReminders}
                      className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="marketing-emails">Marketing Communications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive updates about new events and special offers
                      </p>
                    </div>
                    <Switch
                      id="marketing-emails"
                      checked={marketingEmails}
                      onCheckedChange={setMarketingEmails}
                      className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="mentions-tags">Mentions & Tags</Label>
                      <p className="text-sm text-muted-foreground">
                        Get notified when someone tags you by name
                      </p>
                    </div>
                    <Switch
                      id="mentions-tags"
                      checked={mentionsTags}
                      onCheckedChange={setMentionsTags}
                      className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="event-changes">Event Updates</Label>
                      <p className="text-sm text-muted-foreground">
                        Get notified if an event you're attending is updated
                      </p>
                    </div>
                    <Switch
                      id="event-changes"
                      checked={eventChanges}
                      onCheckedChange={setEventChanges}
                      className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="poll-votes">Poll Activity</Label>
                      <p className="text-sm text-muted-foreground">
                        Notify when your poll has results or someone interacts with your poll
                      </p>
                    </div>
                    <Switch
                      id="poll-votes"
                      checked={pollVotes}
                      onCheckedChange={setPollVotes}
                      className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="reaction-comments">Reactions to Comments</Label>
                      <p className="text-sm text-muted-foreground">
                        Get notified when someone reacts to your comments
                      </p>
                    </div>
                    <Switch
                      id="reaction-comments"
                      checked={reactionComments}
                      onCheckedChange={setReactionComments}
                      className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Security Options */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Security Options
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Password Reset</Label>
                      <p className="text-sm text-muted-foreground">
                        Change your account password for enhanced security
                      </p>
                    </div>
                    <Button variant="outline" disabled>
                      Coming Soon
                    </Button>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Two-Factor Authentication</Label>
                      <p className="text-sm text-muted-foreground">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <Button variant="outline" disabled>
                      Coming Soon
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Danger Zone */}
              <Card className="bg-card border-border border-red-200 dark:border-red-800 animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="flex items-center text-red-600 dark:text-red-400">
                    <Trash2 className="w-5 h-5 mr-2" />
                    Danger Zone
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-[#BA1F1F] flex items-center">
                        <AlertTriangle className="w-4 h-4 mr-2" />
                        Deactivate Account
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Permanently deactivate your account and delete all data. This action cannot be undone.
                      </p>
                    </div>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button className="bg-[#371E1E] hover:bg-[#371E1E]/90 text-[#BA1F1F]">
                          Deactivate Account
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently deactivate your
                            account and remove all your data from our servers, including your
                            bookings, payment plans, and event history.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={handleDeactivateAccount}
                            className="bg-[#371E1E] hover:bg-[#371E1E]/90 text-[#BA1F1F]"
                          >
                            Yes, deactivate my account
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default Settings;