import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { ArrowLeft, Bell, Shield, Trash2, AlertTriangle, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { usePushNotifications } from "@/hooks/usePushNotifications";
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
  const {
    isSupported,
    isSubscribed,
    preferences,
    loading,
    enablePushNotifications,
    unsubscribeFromPush,
    updatePreferences
  } = usePushNotifications();
  
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [eventComments, setEventComments] = useState(true);
  const [eventReminders, setEventReminders] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  const firstName = profile?.full_name?.split(' ')[0] || 'User';

  const handleDeactivateAccount = () => {
    // Handle account deactivation logic here
    console.log("Account deactivation requested");
  };

  const handlePushToggle = async (enabled: boolean) => {
    if (enabled) {
      await enablePushNotifications();
    } else {
      await unsubscribeFromPush();
    }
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
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
                <p className="text-muted-foreground">Manage your account preferences and security settings</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Push Notifications */}
              {isSupported && (
                <Card className="bg-card border-border animate-fade-in-up">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Smartphone className="w-5 h-5 mr-2" />
                      Push Notifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="push-enabled">Enable Push Notifications</Label>
                        <p className="text-sm text-muted-foreground">
                          Receive notifications directly on your device, even when the app is closed
                        </p>
                      </div>
                      <Switch
                        id="push-enabled"
                        checked={preferences.push_enabled}
                        onCheckedChange={handlePushToggle}
                        disabled={loading}
                        className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                      />
                    </div>
                    
                    {preferences.push_enabled && (
                      <>
                        <Separator />
                        
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="push-event-updates">Event Updates</Label>
                              <p className="text-sm text-muted-foreground">
                                Changes to events you're attending
                              </p>
                            </div>
                            <Switch
                              id="push-event-updates"
                              checked={preferences.event_updates}
                              onCheckedChange={(checked) => updatePreferences({ event_updates: checked })}
                              className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="push-event-reminders">Event Reminders</Label>
                              <p className="text-sm text-muted-foreground">
                                Reminders 24 hours before your events
                              </p>
                            </div>
                            <Switch
                              id="push-event-reminders"
                              checked={preferences.event_reminders}
                              onCheckedChange={(checked) => updatePreferences({ event_reminders: checked })}
                              className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="push-comments">Comments & Reactions</Label>
                              <p className="text-sm text-muted-foreground">
                                When someone reacts to or replies to your comments
                              </p>
                            </div>
                            <Switch
                              id="push-comments"
                              checked={preferences.comments}
                              onCheckedChange={(checked) => updatePreferences({ comments: checked })}
                              className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="push-community">Community Alerts</Label>
                              <p className="text-sm text-muted-foreground">
                                Important announcements and community updates
                              </p>
                            </div>
                            <Switch
                              id="push-community"
                              checked={preferences.community_alerts}
                              onCheckedChange={(checked) => updatePreferences({ community_alerts: checked })}
                              className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label htmlFor="push-promotions">Promotions & Offers</Label>
                              <p className="text-sm text-muted-foreground">
                                Special deals and promotional offers
                              </p>
                            </div>
                            <Switch
                              id="push-promotions"
                              checked={preferences.promotions}
                              onCheckedChange={(checked) => updatePreferences({ promotions: checked })}
                              className="data-[state=checked]:bg-[#183A2F] data-[state=unchecked]:bg-[#371E1E]"
                            />
                          </div>
                        </div>
                        
                        <Separator />
                        
                        <div className="bg-muted/50 p-4 rounded-lg">
                          <h4 className="text-sm font-medium mb-2">Privacy Notice</h4>
                          <p className="text-xs text-muted-foreground">
                            By enabling push notifications, you consent to receiving alerts on your device. 
                            We comply with Australian Privacy Principles and GDPR. Your notification preferences 
                            can be changed anytime. We do not share your device information with third parties.
                            {' '}
                            <Link to="/privacy" className="underline">Learn more</Link>
                          </p>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Email & Event Notifications */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="w-5 h-5 mr-2" />
                    Email Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="event-reminders">Event Reminders</Label>
                      <p className="text-sm text-muted-foreground">
                        Get email reminders 24 hours before your paranormal adventures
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
                </CardContent>
              </Card>

              {/* Community Notifications */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="w-5 h-5 mr-2" />
                    Community Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="event-comments">Event Comments</Label>
                      <p className="text-sm text-muted-foreground">
                        Email notifications for comments on events you're attending
                      </p>
                    </div>
                    <Switch
                      id="event-comments"
                      checked={eventComments}
                      onCheckedChange={setEventComments}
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
                    <Button 
                      variant="outline"
                      onClick={() => {
                        // Implement password reset functionality
                        console.log("Password reset requested");
                      }}
                    >
                      Reset Password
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
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Danger Zone
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-[#BA1F1F] flex items-center">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Deactivate Account
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Permanently deactivate your account and delete all data. This action cannot be undone.
                      </p>
                    </div>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button className="bg-[#371E1E] hover:bg-[#371E1E]/90 text-[#BA1F1F] flex items-center">
                          <Trash2 className="w-4 h-4 mr-2" />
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