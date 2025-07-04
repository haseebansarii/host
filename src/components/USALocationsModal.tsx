import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

interface USALocationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const USALocationsModal = ({ isOpen, onClose }: USALocationsModalProps) => {
  const destinations = [
    "Clown Motel",
    "Goldfield Hotel", 
    "Mackay Mansion",
    "Silver Queen Hotel",
    "Gold Hill Saloon",
    "Yellow Jacket Mine",
    "Miner's Cabin",
    "Area 51 Travel Center",
    "Amargosa Opera House",
    "Pioneer Saloon",
    "Death Valley",
    "The Mob Museum",
    "Las Vegas",
    "Zak Bagans' Haunted Museum",
    "Golden Gate Bridge"
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-foreground">USA Paranormal Road Trip Destinations</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-3 py-4 max-h-96 overflow-y-auto">
          {destinations.map((destination, index) => (
            <div key={index} className="flex items-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-[#403514] flex-shrink-0" />
              <span className="text-muted-foreground">{destination}</span>
            </div>
          ))}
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

export default USALocationsModal;