
import { TableCell, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Calendar, Copy, Eye, Edit } from "lucide-react";
import { AdminNotesDialog } from "./AdminNotesDialog";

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

interface WaitlistEntryProps {
  entry: WaitlistEntry;
  isEditDialogOpen: boolean;
  onEditDialogChange: (open: boolean) => void;
  editingNotes: string;
  onEditingNotesChange: (notes: string) => void;
  onSaveNotes: () => void;
  onCancelNotes: () => void;
  onTriggerEdit: () => void;
  onViewNotes: () => void;
  onCopyEmail: (email: string) => void;
  formatDate: (dateString: string) => string;
}

export const WaitlistEntry = ({
  entry,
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
}: WaitlistEntryProps) => {
  return (
    <TableRow>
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
              onClick={() => onCopyEmail(entry.email)}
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
              onClick={onViewNotes}
              className="text-blue-500 hover:text-blue-600"
            >
              <Eye className="w-4 h-4" />
            </Button>
          )}
          
          <Button
            size="sm"
            variant="ghost"
            onClick={onTriggerEdit}
            className="text-muted-foreground hover:text-foreground"
          >
            <Edit className="w-4 h-4" />
          </Button>
          
          <AdminNotesDialog
            isOpen={isEditDialogOpen}
            onOpenChange={onEditDialogChange}
            guestName={entry.full_name}
            existingNotes={entry.admin_notes || ''}
            editingNotes={editingNotes}
            onNotesChange={onEditingNotesChange}
            onSave={onSaveNotes}
            onCancel={onCancelNotes}
            onTriggerClick={onTriggerEdit}
          />
        </div>
      </TableCell>
    </TableRow>
  );
};
