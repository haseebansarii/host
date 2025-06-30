
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, Users, Mail, Phone, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface WaitlistEntry {
  id: string;
  event_name: string;
  full_name: string;
  email: string;
  phone?: string;
  notes?: string;
  created_at: string;
}

const AdminWaitlist = () => {
  const { user, loading, isAdmin } = useAuth();
  const { toast } = useToast();
  const [waitlistEntries, setWaitlistEntries] = useState<WaitlistEntry[]>([]);
  const [filteredEntries, setFilteredEntries] = useState<WaitlistEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                   day === 2 || day === 22 ? 'nd' : 
                   day === 3 || day === 23 ? 'rd' : 'th';
    const month = date.toLocaleString('en-AU', { month: 'long' });
    const year = date.getFullYear();
    const time = date.toLocaleTimeString('en-AU', { hour: '2-digit', minute: '2-digit' });
    return `${day}${suffix} ${month}, ${year} at ${time}`;
  };

  // Redirect non-admin users
  if (!loading && (!user || !isAdmin)) {
    return <Navigate to="/login" replace />;
  }

  useEffect(() => {
    fetchWaitlistEntries();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = waitlistEntries.filter(entry => 
        entry.event_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredEntries(filtered);
    } else {
      setFilteredEntries(waitlistEntries);
    }
  }, [searchTerm, waitlistEntries]);

  const fetchWaitlistEntries = async () => {
    try {
      const { data, error } = await supabase
        .from('waitlist_submissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      setWaitlistEntries(data || []);
      setFilteredEntries(data || []);
    } catch (error) {
      console.error('Error fetching waitlist entries:', error);
      toast({
        title: "Error",
        description: "Failed to load waitlist entries.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Group entries by event name
  const groupedEntries = filteredEntries.reduce((acc, entry) => {
    if (!acc[entry.event_name]) {
      acc[entry.event_name] = [];
    }
    acc[entry.event_name].push(entry);
    return acc;
  }, {} as Record<string, WaitlistEntry[]>);

  // Show loading state while checking auth
  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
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
                <h1 className="text-3xl font-bold text-foreground mb-2">Waitlist Management</h1>
                <p className="text-muted-foreground">View and manage all waitlist submissions</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Input 
                placeholder="Search by event, name, or email..." 
                className="w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button size="sm" variant="outline">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Submissions</p>
                    <p className="text-2xl font-bold text-foreground">{filteredEntries.length}</p>
                  </div>
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Events</p>
                    <p className="text-2xl font-bold text-foreground">{Object.keys(groupedEntries).length}</p>
                  </div>
                  <Mail className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">With Notes</p>
                    <p className="text-2xl font-bold text-foreground">
                      {filteredEntries.filter(entry => entry.notes && entry.notes.trim()).length}
                    </p>
                  </div>
                  <MessageSquare className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Waitlist Entries by Event */}
          <div className="space-y-8">
            {Object.keys(groupedEntries).length > 0 ? (
              Object.entries(groupedEntries).map(([eventName, entries]) => (
                <Card key={eventName} className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-xl text-foreground flex items-center justify-between">
                      <span>{eventName}</span>
                      <span className="text-sm font-normal text-muted-foreground">
                        {entries.length} submission{entries.length !== 1 ? 's' : ''}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Notes</TableHead>
                          <TableHead>Submitted</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {entries.map((entry) => (
                          <TableRow key={entry.id}>
                            <TableCell className="font-medium">{entry.full_name}</TableCell>
                            <TableCell>{entry.email}</TableCell>
                            <TableCell>{entry.phone || "—"}</TableCell>
                            <TableCell className="max-w-xs">
                              {entry.notes ? (
                                <div className="truncate" title={entry.notes}>
                                  {entry.notes}
                                </div>
                              ) : (
                                "—"
                              )}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">
                              {formatDate(entry.created_at)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No waitlist submissions found.</p>
                {searchTerm && (
                  <p className="text-sm mt-2">Try adjusting your search terms.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminWaitlist;
