
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Star, Check } from "lucide-react";
import { Link } from "react-router-dom";

interface MembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MembershipModal = ({ isOpen, onClose }: MembershipModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <Star className="w-8 h-8 text-[#E7B008] mr-3" />
            <DialogTitle className="text-3xl text-foreground">Become a VIP Member</DialogTitle>
          </div>
          <p className="text-xl text-muted-foreground text-center">
            Join our paranormal community and unlock exclusive benefits!
          </p>
        </DialogHeader>
        
        <div className="space-y-8 mt-6">
          <div className="bg-[#E7B008]/10 border border-[#E7B008]/30 rounded-lg p-6">
            <h3 className="text-[#E7B008] font-bold text-lg mb-4">VIP Member Benefits</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-[#E7B008]" />
                <span className="text-sm">React to events</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-[#E7B008]" />
                <span className="text-sm">Comment on adventures</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-[#E7B008]" />
                <span className="text-sm">Early booking access</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-[#E7B008]" />
                <span className="text-sm">Exclusive member events</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-[#E7B008]" />
                <span className="text-sm">Access to member dashboard</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-[#E7B008]" />
                <span className="text-sm">Special merchandise discounts</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-900/20 to-orange-900/20 border border-purple-500/30 rounded-lg p-6">
            <h3 className="text-purple-300 font-bold text-lg mb-3">Next Room Member</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Upgrade to Next Room Member status by booking your first paranormal adventure and unlock even more exclusive benefits!
            </p>
            <div className="flex items-center space-x-3">
              <Check className="w-5 h-5 text-purple-300" />
              <span className="text-sm text-purple-200">Priority booking for limited events</span>
            </div>
          </div>

          <div className="text-center space-y-4">
            <Link to="/login" onClick={onClose}>
              <Button size="lg" className="text-lg px-8 py-6">
                <Star className="w-5 h-5 mr-2" />
                Join the Paranormal Community
              </Button>
            </Link>
            
            <p className="text-muted-foreground text-sm">
              Ready to explore the unknown? Start your paranormal journey today!
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MembershipModal;
