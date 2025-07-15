import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Crown, Check } from "lucide-react";

interface MembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowAuth: () => void;
}
const MembershipModal = ({
  isOpen,
  onClose,
  onShowAuth
}: MembershipModalProps) => {
  return <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-background border-border">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <Crown className="w-7 h-7 text-[#403514] mr-3" />
            <DialogTitle className="text-foreground text-xl">Become a VIP Member</DialogTitle>
          </div>
          <p className="text-muted-foreground text-center">
            Join our Paranormal Community and Unlock Exclusive Benefits
          </p>
        </DialogHeader>
        
        <div className="space-y-6 mt-6">
          <div className="bg-[#403514] border border-[#E7B008]/30 rounded-lg p-6">
            <h3 className="text-[#E7B008] font-bold text-lg mb-4">VIP Member Benefits</h3>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="flex items-center space-x-3">
                <Check className="w-4 h-4 text-[#E7B008]" />
                <span className="text-sm text-[#E7B008]">React to events</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-4 h-4 text-[#E7B008]" />
                <span className="text-sm text-[#E7B008]">Comment on adventures</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-4 h-4 text-[#E7B008]" />
                <span className="text-sm text-[#E7B008]">Early booking access</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-4 h-4 text-[#E7B008]" />
                <span className="text-sm text-[#E7B008]">Exclusive member events</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-4 h-4 text-[#E7B008]" />
                <span className="text-sm text-[#E7B008]">Access to member dashboard</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-4 h-4 text-[#E7B008]" />
                <span className="text-sm text-[#E7B008]">Special merchandise discounts</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-950 to-purple-900 border border-purple-300/50 rounded-lg p-6">
            <h3 className="text-purple-300 font-bold text-lg mb-3">Next Room Member</h3>
            <p className="text-purple-300 text-sm mb-4">
              Upgrade to Next Room Member status by booking your first paranormal adventure and unlock even more exclusive benefits!
            </p>
            <div className="flex items-center space-x-3">
              <Check className="w-4 h-4 text-purple-300" />
              <span className="text-sm text-purple-300">Priority booking for limited events</span>
            </div>
          </div>

          <div className="text-center">
            <Button 
              size="lg" 
              className="w-full bg-gray-600 text-gray-400 px-8 py-3 text-sm cursor-not-allowed"
              disabled
              onClick={() => {
                // Disabled for construction
              }}
            >
              <Crown className="w-5 h-5 mr-2" />
              Registrations Currently Closed
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>;
};
export default MembershipModal;