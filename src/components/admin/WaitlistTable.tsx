
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users } from "lucide-react";
import { WaitlistEntry } from "./WaitlistEntry";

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

interface WaitlistTableProps {
  entries: WaitlistEntry[];
  searchTerm: string;
  isEditDialogOpen: boolean;
  onEditDialogChange: (open: boolean) => void;
  editingNotes: { id: string; notes: string; } | null;
  onEditingNotesChange: (notes: string) => void;
  onSaveNotes: () => void;
  onCancelNotes: () => void;
  onTriggerEdit: (entry: WaitlistEntry) => void;
  onViewNotes: (entry: WaitlistEntry) => void;
  onCopyEmail: (email: string) => void;
  formatDate: (dateString: string) => string;
}

export const WaitlistTable = ({
  entries,
  searchTerm,
  isEditDialogOpen,
  onEditDialogChange,
  editingNotes,
  onEditingNotesChange,
  onSaveNotes,
  onCancelNotes,
  onTriggerEdit,
  onViewNotes,
  onCopyEmail,
  formatDate
}: WaitlistTableProps) => {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Users className="w-5 h-5 mr-2" />
          Waitlist Entries ({entries.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        {entries.length === 0 ? (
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
                {entries.map((entry) => (
                  <WaitlistEntry
                    key={entry.id}
                    entry={entry}
                    isEditDialogOpen={isEditDialogOpen && editingNotes?.id === entry.id}
                    onEditDialogChange={onEditDialogChange}
                    editingNotes={editingNotes?.id === entry.id ? editingNotes.notes : ''}
                    onEditingNotesChange={onEditingNotesChange}
                    onSaveNotes={onSaveNotes}
                    onCancelNotes={onCancelNotes}
                    onTriggerEdit={() => onTriggerEdit(entry)}
                    onViewNotes={() => onViewNotes(entry)}
                    onCopyEmail={onCopyEmail}
                    formatDate={formatDate}
                  />
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
