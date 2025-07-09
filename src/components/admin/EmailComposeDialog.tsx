import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Upload, Store } from "lucide-react";

interface EmailContent {
  subject: string;
  message: string;
  attachments: any[];
}

interface EmailComposeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  emailContent: EmailContent;
  setEmailContent: (content: EmailContent) => void;
  selectedCustomers: Set<number>;
  onSend: () => void;
}

const EmailComposeDialog = ({
  open,
  onOpenChange,
  emailContent,
  setEmailContent,
  selectedCustomers,
  onSend
}: EmailComposeDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Compose Email to Customers</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              value={emailContent.subject}
              onChange={(e) => setEmailContent({...emailContent, subject: e.target.value})}
              placeholder="Email subject"
            />
          </div>
          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={emailContent.message}
              onChange={(e) => setEmailContent({...emailContent, message: e.target.value})}
              placeholder="Email message"
              rows={6}
            />
          </div>
          <div>
            <Label>Attachments & Product Sharing</Label>
            <div className="border-2 border-dashed border-border rounded-lg p-4">
              <Button variant="outline" size="sm" className="mr-2 mb-2">
                <Upload className="w-4 h-4 mr-2" />
                Upload Image
              </Button>
              <Button variant="outline" size="sm" className="mr-2 mb-2">
                <Store className="w-4 h-4 mr-2" />
                Share Product
              </Button>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            Recipients: {selectedCustomers.size} selected customers
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
            onClick={onSend}
          >
            <Mail className="w-4 h-4 mr-2" />
            Send Email
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EmailComposeDialog;