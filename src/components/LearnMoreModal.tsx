
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface LearnMoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventType: 'usa' | 'tasmania';
}

const LearnMoreModal = ({ isOpen, onClose, eventType }: LearnMoreModalProps) => {
  const renderUSAContent = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold mb-4">American Paranormal Road Trip – Haunted Highlights</h3>
      <div className="space-y-2">
        {[
          'Clown Motel',
          'Goldfield Hotel',
          'Mackay Mansion',
          'Silver Queen Hotel',
          'Gold Hill Saloon',
          'Yellow Jacket Mine',
          'Area 51 Travel Center',
          'Amargosa Opera House',
          'Pioneer Saloon',
          'Death Valley',
          'The Mob Museum, Las Vegas',
          "Zak Bagans' Haunted Museum",
          'Golden Gate Bridge',
          '...and more to come.'
        ].map((location, index) => (
          <div key={index} className="flex items-center gap-2">
            <ChevronRight className="w-4 h-4 text-[#403514] flex-shrink-0" />
            <span className="text-sm">{location}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTasmaniaContent = () => (
    <div className="space-y-4 text-center">
      <h3 className="text-lg font-semibold mb-4">Tasmania Paranormal Getaway</h3>
      <div className="space-y-3 text-muted-foreground">
        <p>This adventure is currently in the planning phase. We're excited to reveal more soon.</p>
        <p>Join the waitlist now to be the first to know when bookings go live, especially as places will be strictly limited.</p>
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="sr-only">Event Details</DialogTitle>
        </DialogHeader>
        
        <div className="py-4">
          {eventType === 'usa' ? renderUSAContent() : renderTasmaniaContent()}
        </div>

        <div className="flex justify-center pt-4">
          <Button onClick={onClose} variant="outline">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LearnMoreModal;
