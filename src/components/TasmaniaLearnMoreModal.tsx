import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
interface TasmaniaLearnMoreModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const TasmaniaLearnMoreModal = ({
  isOpen,
  onClose
}: TasmaniaLearnMoreModalProps) => {
  return <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-bold text-foreground text-lg">Tasmania Paranormal Getaway</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <p className="text-muted-foreground">
            We're thrilled to be working on an unforgettable paranormal getaway in one of Australia's most haunted locations.
          </p>
          <p className="text-muted-foreground">
            The event will take place on 12th February 2026, and we'll be releasing more details soon.
          </p>
          <p className="text-muted-foreground">
            Want first access? Join the waitlist now and be among the first to know when bookings open.
          </p>
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={onClose} variant="outline">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>;
};
export default TasmaniaLearnMoreModal;