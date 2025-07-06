
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight, X } from "lucide-react";

interface VietnamLearnMoreModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VietnamLearnMoreModal = ({
  isOpen,
  onClose
}: VietnamLearnMoreModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold text-foreground mb-4 text-left">
              Vietnam Battlefield Tour
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="p-1 h-auto hover:bg-muted/50"
            >
              <X className="w-5 h-5 text-muted-foreground hover:text-foreground" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-lg text-muted-foreground text-left">
              Explore the battlefields of Vietnam on a reflective and powerful journey through history.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Tour Highlights</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Hoà Lò Prison - Historical prison museum
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  DMZ (Vietnamese Demilitarized Zone) - Historical boundary
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Hoi An - Ancient trading port with rich history
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Long Tan - Significant battlefield site
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Nui Dat - Historic battlefield location
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Cu Chi Tunnels - Underground tunnel network
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  War Remnants Museum - Historical exhibits
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">What's Included</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Expert historical guides
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  13 nights accommodation
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Ground transportation
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Cultural experiences
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Group meals and activities
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Welcome Dinner
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-3 h-3 text-white transform -rotate-45 flex-shrink-0" />
                  Farewell Group Dinner - Vietnamese Barbecue Experience ⭐
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold text-foreground mb-2 text-left">Planning Phase</h3>
            <p className="text-muted-foreground mb-4 text-left">
              We're currently developing the detailed itinerary for this powerful historical journey.
              More information will be available in Winter 2025.
            </p>
            <p className="text-sm text-muted-foreground text-left">
              This tour will be a respectful exploration of Vietnam's history, focusing on understanding 
              and remembrance of significant events and locations.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VietnamLearnMoreModal;
