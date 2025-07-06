import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Flag, Pin, Trash2, MessageSquare, Users, Eye, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface FlaggedContent {
  id: string;
  type: 'comment' | 'reply';
  content: string;
  user_name: string;
  event_title: string;
  flag_reason: string;
  created_at: string;
  is_resolved: boolean;
}

const AdminContentModeration = () => {
  const [flaggedContent, setFlaggedContent] = useState<FlaggedContent[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    fetchFlaggedContent();
  }, []);

  const fetchFlaggedContent = async () => {
    try {
      // Fetch flagged comments
      const { data: comments, error: commentsError } = await supabase
        .from('comments')
        .select(`
          id,
          content,
          user_id,
          created_at,
          is_flagged,
          event_id
        `)
        .eq('is_flagged', true)
        .eq('is_deleted', false);

      if (commentsError) throw commentsError;

      // Fetch flagged replies
      const { data: replies, error: repliesError } = await supabase
        .from('comment_replies')
        .select(`
          id,
          content,
          user_id,
          created_at,
          is_flagged,
          event_id
        `)
        .eq('is_flagged', true)
        .eq('is_deleted', false);

      if (repliesError) throw repliesError;

      // Combine and format data
      const formattedContent: FlaggedContent[] = [
        ...(comments || []).map(item => ({
          id: item.id,
          type: 'comment' as const,
          content: item.content,
          user_name: 'User', // Would get from profiles table
          event_title: 'Event', // Would get from events table
          flag_reason: 'Inappropriate content',
          created_at: item.created_at,
          is_resolved: false
        })),
        ...(replies || []).map(item => ({
          id: item.id,
          type: 'reply' as const,
          content: item.content,
          user_name: 'User',
          event_title: 'Event',
          flag_reason: 'Inappropriate content',
          created_at: item.created_at,
          is_resolved: false
        }))
      ];

      setFlaggedContent(formattedContent);
    } catch (error) {
      console.error('Error fetching flagged content:', error);
      toast({
        title: "Error",
        description: "Failed to load flagged content.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (item: FlaggedContent) => {
    try {
      const tableName = item.type === 'comment' ? 'comments' : 'comment_replies';
      const { error } = await supabase
        .from(tableName)
        .update({ is_flagged: false })
        .eq('id', item.id);

      if (error) throw error;

      setFlaggedContent(prev => prev.filter(content => content.id !== item.id));
      toast({
        title: "Content approved",
        description: "The content has been approved and is now visible.",
      });
    } catch (error) {
      console.error('Error approving content:', error);
      toast({
        title: "Error",
        description: "Failed to approve content.",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (item: FlaggedContent) => {
    try {
      const tableName = item.type === 'comment' ? 'comments' : 'comment_replies';
      const { error } = await supabase
        .from(tableName)
        .update({ is_deleted: true })
        .eq('id', item.id);

      if (error) throw error;

      setFlaggedContent(prev => prev.filter(content => content.id !== item.id));
      toast({
        title: "Content deleted",
        description: "The inappropriate content has been removed.",
      });
    } catch (error) {
      console.error('Error deleting content:', error);
      toast({
        title: "Error",
        description: "Failed to delete content.",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading moderation queue...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div className="flex items-center">
              <Link to="/admin" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Content Moderation</h1>
                <p className="text-muted-foreground">Review and moderate flagged community content</p>
              </div>
            </div>
          </div>

          <Tabs defaultValue="flagged" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="flagged">
                <Flag className="w-4 h-4 mr-2" />
                Flagged ({flaggedContent.length})
              </TabsTrigger>
              <TabsTrigger value="reports">
                <MessageSquare className="w-4 h-4 mr-2" />
                User Reports
              </TabsTrigger>
              <TabsTrigger value="analytics">
                <Eye className="w-4 h-4 mr-2" />
                Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="flagged" className="space-y-6">
              {flaggedContent.length === 0 ? (
                <Card className="bg-card border-border">
                  <CardContent className="p-12 text-center">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">All Clear!</h3>
                    <p className="text-muted-foreground">
                      No flagged content to review at the moment.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {flaggedContent.map((item) => (
                    <Card key={item.id} className="bg-card border-border border-l-4 border-l-red-500">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-2">
                            <Badge variant="destructive">
                              <Flag className="w-3 h-3 mr-1" />
                              Flagged
                            </Badge>
                            <Badge variant="outline">
                              {item.type}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              by {item.user_name} • {new Date(item.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleApprove(item)}
                              className="text-green-600 hover:bg-green-50 dark:hover:bg-green-950"
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Approve
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(item)}
                              className="text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
                            >
                              <Trash2 className="w-4 h-4 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Content:</label>
                            <div className="bg-muted/20 rounded-lg p-3 mt-1">
                              <p className="text-foreground">{item.content}</p>
                            </div>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Event:</label>
                            <p className="text-foreground">{item.event_title}</p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Reason for flagging:</label>
                            <p className="text-foreground">{item.flag_reason}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <Card className="bg-card border-border">
                <CardContent className="p-12 text-center">
                  <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No User Reports</h3>
                  <p className="text-muted-foreground">
                    User reports will appear here when community members flag content.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Total Flagged</p>
                        <p className="text-2xl font-bold text-foreground">{flaggedContent.length}</p>
                      </div>
                      <Flag className="w-8 h-8 text-red-500" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Resolved Today</p>
                        <p className="text-2xl font-bold text-foreground">0</p>
                      </div>
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Response Time</p>
                        <p className="text-2xl font-bold text-foreground">~5min</p>
                      </div>
                      <Eye className="w-8 h-8 text-blue-500" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminContentModeration;