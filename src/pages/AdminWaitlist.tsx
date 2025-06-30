
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, Search, Users, Mail, Phone, Calendar, FileText, Save, Edit3, Copy, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface WaitlistEntry {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  phone: string | null;
  event_name: string;
  notes: string | null;
  admin_notes: string | null;
}

const AdminWaitlist = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [waitlistEntries, setWaitlistEntries] = useState<WaitlistEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingNotes, setEditingNotes] = useState<{ id: string; notes: string; } | null>(null);
  const [viewingNotes, setViewingNotes] = useState<{ id: string; notes: string; name: string; } | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  useEffect(() => {
    fetchWaitlistEntries();
  }, []);

  const fetchWaitlistEntries = async () => {
    try {
      const { data, error } = await supabase
        .from('waitlist_submissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setWaitlistEntries(data || []);
    } catch (error) {
      console.error('Error fetching waitlist entries:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredEntries = waitlistEntries.filter(entry =>
    entry.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.event_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSaveNotes = async () => {
    if (!editingNotes) return;

    try {
      const { error } = await supabase
        .from('waitlist_submissions')
        .update({ admin_notes: editingNotes.notes })
        .eq('id', editingNotes.id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Notes saved successfully."
      });

      setEditingNotes(null);
      setIsEditDialogOpen(false);
      fetchWaitlistEntries();
    } catch (error) {
      console.error('Error saving notes:', error);
      toast({
        title: "Error",
        description: "Failed to save notes.",
        variant: "destructive"
      });
    }
  };

  const handleCancelNotes = () => {
    setEditingNotes(null);
    setIsEditDialogOpen(false);
  };

  const handleViewNotes = (entry: WaitlistEntry) => {
    setViewingNotes({
      id: entry.id,
      notes: entry.admin_notes || 'No notes available',
      name: entry.full_name
    });
    setIsViewDialogOpen(true);
  };

  const copyEmailToClipboard = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      toast({
        title: "Email Copied",
        description: `${email} has been copied to your clipboard.`
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Unable to copy email to clipboard."
      });
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                   day === 2 || day === 22 ? 'nd' : 
                   day === 3 || day === 23 ? 'rd' : 'th';
    return date.toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).replace(/\d+/, `${day}${suffix}`);
  };

  if (loading) {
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
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 animate-fade-in-up space-y-4 lg:space-y-0">
            <div className="flex items-center">
              <Link to="/admin" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2 text-left">Waitlist Management</h1>
                <p className="text-muted-foreground text-left">Manage event waitlist and follow up with interested guests</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Input 
                placeholder="Search waitlist entries..." 
                className="w-full sm:w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button size="sm" variant="outline">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Waitlist Entries ({filteredEntries.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {filteredEntries.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Waitlist Entries Found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? 'No entries match your search criteria.' : 'No one has joined the waitlist yet.'}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Guest Details</TableHead>
                        <TableHead className="text-left">Event Interest</TableHead>
                        <TableHead>Submission Date</TableHead>
                        <TableHead>Guest Notes</TableHead>
                        <TableHead>Admin Notes</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredEntries.map((entry) => (
                        <TableRow key={entry.id}>
                          <TableCell>
                            <div className="space-y-1">
                              <p className="font-medium text-left">{entry.full_name}</p>
                              <div className="flex items-center text-sm text-muted-foreground">
                                <Mail className="w-3 h-3 mr-1" />
                                <span className="mr-2">{entry.email}</span>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-6 w-6 p-0"
                                  onClick={() => copyEmailToClipboard(entry.email)}
                                >
                                  <Copy className="w-3 h-3" />
                                </Button>
                              </div>
                              {entry.phone && (
                                <p className="text-sm text-muted-foreground flex items-center">
                                  <Phone className="w-3 h-3 mr-1" />
                                  {entry.phone}
                                </p>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-left">
                              <Badge variant="outline">
                                {entry.event_name}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <p className="flex items-center text-sm">
                              <Calendar className="w-4 h-4 mr-1 text-muted-foreground" />
                              {formatDate(entry.created_at)}
                            </p>
                          </TableCell>
                          <TableCell>
                            <p className="text-sm text-muted-foreground max-w-xs text-left">
                              {entry.notes || 'No notes provided'}
                            </p>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {entry.admin_notes && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleViewNotes(entry)}
                                  className="text-blue-500 hover:text-blue-600"
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                              )}
                              
                              {/* Edit Notes Dialog */}
                              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                                <DialogTrigger asChild>
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    onClick={() => {
                                      setEditingNotes({
                                        id: entry.id,
                                        notes: entry.admin_notes || ''
                                      });
                                      setIsEditDialogOpen(true);
                                    }}
                                    className="text-left"
                                  >
                                    <Edit3 className="w-4 h-4 mr-1" />
                                    {entry.admin_notes ? 'Edit' : 'Add'} Notes
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Admin Notes - {entry.full_name}</DialogTitle>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div>
                                      <label className="text-sm font-medium">Notes for {entry.full_name}</label>
                                      <Textarea
                                        value={editingNotes?.notes || ''}
                                        onChange={(e) => setEditingNotes(prev => 
                                          prev ? { ...prev, notes: e.target.value } : null
                                        )}
                                        placeholder="Add notes about follow-up calls, special requests, etc..."
                                        rows={4}
                                      />
                                    </div>
                                    <div className="flex justify-end space-x-2">
                                      <Button variant="outline" onClick={handleCancelNotes}>
                                        Cancel
                                      </Button>
                                      <Button onClick={handleSaveNotes}>
                                        <Save className="w-4 h-4 mr-2" />
                                        Save Notes
                                      </Button>
                                    </div>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>

          {/* View Notes Dialog */}
          <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Admin Notes - {viewingNotes?.name}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm whitespace-pre-wrap">{viewingNotes?.notes}</p>
                </div>
                <div className="flex justify-end">
                  <Button onClick={() => setIsViewDialogOpen(false)}>
                    Close
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminWaitlist;
