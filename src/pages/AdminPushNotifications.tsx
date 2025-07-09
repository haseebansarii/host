import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import DashboardSidebar from "@/components/DashboardSidebar";
import { PushNotificationForm } from "@/components/admin/PushNotificationForm";
import { PushNotificationHistory } from "@/components/admin/PushNotificationHistory";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Bell, Send, History, Settings } from "lucide-react";
import { Link } from "react-router-dom";

const AdminPushNotifications = () => {
  const [activeTab, setActiveTab] = useState("send");

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="lg:pl-72">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center mb-8 animate-fade-in-up">
              <Link to="/admin/dashboard" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Push Notifications</h1>
                <p className="text-muted-foreground">
                  Send instant notifications to your users across all devices
                </p>
              </div>
            </div>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-fade-in-up">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Subscribers</CardTitle>
                  <Bell className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">1,247</div>
                  <p className="text-xs text-muted-foreground">
                    +12% from last month
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Notifications Sent</CardTitle>
                  <Send className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">89</div>
                  <p className="text-xs text-muted-foreground">
                    This month
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Delivery Rate</CardTitle>
                  <Settings className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">94.2%</div>
                  <p className="text-xs text-muted-foreground">
                    Average this month
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <div className="animate-fade-in-up">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="send" className="flex items-center">
                    <Send className="w-4 h-4 mr-2" />
                    Send Notification
                  </TabsTrigger>
                  <TabsTrigger value="history" className="flex items-center data-[state=active]:bg-foreground data-[state=active]:text-background">
                    <History className="w-4 h-4 mr-2" />
                    History & Analytics
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="send" className="space-y-6">
                  <PushNotificationForm />
                </TabsContent>

                <TabsContent value="history" className="space-y-6">
                  <PushNotificationHistory />
                </TabsContent>
              </Tabs>
            </div>

            {/* Help Section */}
            <Card className="mt-8 animate-fade-in-up">
              <CardHeader>
                <CardTitle className="text-lg">Push Notification Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Best Practices</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Keep titles under 50 characters</li>
                      <li>• Keep messages under 160 characters</li>
                      <li>• Use clear, actionable language</li>
                      <li>• Test with small groups first</li>
                      <li>• Respect user preferences and timing</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Compliance & Privacy</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Users must opt-in to receive notifications</li>
                      <li>• Respect unsubscribe requests immediately</li>
                      <li>• Follow Australian Privacy Principles</li>
                      <li>• Comply with GDPR for international users</li>
                      <li>• Never send spam or irrelevant content</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPushNotifications;