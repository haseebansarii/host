import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface TasmaniaLearnMoreModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TasmaniaLearnMoreModal = ({ isOpen, onClose }: TasmaniaLearnMoreModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground">Tasmania Paranormal Getaway</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <p className="text-muted-foreground">
            We're currently preparing something special for this event on 12th February 2026.
          </p>
          <p className="text-muted-foreground">
            Expect historic haunts, dramatic locations, and eerie encounters.
          </p>
          <p className="text-muted-foreground">
            More details will be released soon — get on the waitlist to stay updated and secure your spot early.
          </p>
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={onClose} variant="outline">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TasmaniaLearnMoreModal;