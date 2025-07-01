
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { WaitlistHeader } from "@/components/admin/WaitlistHeader";
import { WaitlistTable } from "@/components/admin/WaitlistTable";
import { ViewNotesDialog } from "@/components/admin/ViewNotesDialog";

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

  const handleTriggerEdit = (entry: WaitlistEntry) => {
    setEditingNotes({
      id: entry.id,
      notes: entry.admin_notes || ''
    });
    setIsEditDialogOpen(true);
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
          <WaitlistHeader
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            totalEntries={filteredEntries.length}
          />

          <WaitlistTable
            entries={filteredEntries}
            searchTerm={searchTerm}
            isEditDialogOpen={isEditDialogOpen}
            onEditDialogChange={setIsEditDialogOpen}
            editingNotes={editingNotes}
            onEditingNotesChange={(notes) => setEditingNotes(prev => 
              prev ? { ...prev, notes } : null
            )}
            onSaveNotes={handleSaveNotes}
            onCancelNotes={handleCancelNotes}
            onTriggerEdit={handleTriggerEdit}
            onViewNotes={handleViewNotes}
            onCopyEmail={copyEmailToClipboard}
            formatDate={formatDate}
          />

          <ViewNotesDialog
            isOpen={isViewDialogOpen}
            onClose={() => setIsViewDialogOpen(false)}
            guestName={viewingNotes?.name || ''}
            notes={viewingNotes?.notes || ''}
          />
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminWaitlist;
