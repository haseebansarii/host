
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Save, Edit3 } from "lucide-react";

interface AdminNotesDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  guestName: string;
  existingNotes: string;
  editingNotes: string;
  onNotesChange: (notes: string) => void;
  onSave: () => void;
  onCancel: () => void;
  onTriggerClick: () => void;
}

export const AdminNotesDialog = ({
  isOpen,
  onOpenChange,
  guestName,
  existingNotes,
  editingNotes,
  onNotesChange,
  onSave,
  onCancel,
  onTriggerClick
}: AdminNotesDialogProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button 
          size="sm" 
          variant="outline" 
          onClick={onTriggerClick}
          className="text-left"
        >
          <Edit3 className="w-4 h-4 mr-1" />
          {existingNotes ? 'Edit' : 'Add'} Notes
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Admin Notes - {guestName}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Notes for {guestName}</label>
            <Textarea
              value={editingNotes}
              onChange={(e) => onNotesChange(e.target.value)}
              placeholder="Add notes about follow-up calls, special requests, etc..."
              rows={4}
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button onClick={onSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Notes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
