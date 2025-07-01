
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Crown, Check } from "lucide-react";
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
            <Crown className="w-8 h-8 mr-3" style={{
              color: '#403514'
            }} />
            <DialogTitle className="text-foreground text-2xl">Become a VIP Member</DialogTitle>
          </div>
          <p className="text-muted-foreground text-center text-base">
            Join our Paranormal Community and Unlock Exclusive Benefits
          </p>
        </DialogHeader>
        
        <div className="space-y-8 mt-6">
          <div className="border border-[#E7B008]/30 rounded-lg p-6" style={{
            backgroundColor: 'rgba(64, 53, 20, 0.95)',
            backdropFilter: 'blur(8px)'
          }}>
            <h3 className="font-bold text-lg mb-4" style={{
              color: '#E7B008'
            }}>VIP Member Benefits</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5" style={{
                  color: '#E7B008'
                }} />
                <span className="text-sm" style={{
                  color: '#E7B008'
                }}>React to events</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5" style={{
                  color: '#E7B008'
                }} />
                <span className="text-sm" style={{
                  color: '#E7B008'
                }}>Comment on adventures</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5" style={{
                  color: '#E7B008'
                }} />
                <span className="text-sm" style={{
                  color: '#E7B008'
                }}>Early booking access</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5" style={{
                  color: '#E7B008'
                }} />
                <span className="text-sm" style={{
                  color: '#E7B008'
                }}>Exclusive member events</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5" style={{
                  color: '#E7B008'
                }} />
                <span className="text-sm" style={{
                  color: '#E7B008'
                }}>Access to member dashboard</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5" style={{
                  color: '#E7B008'
                }} />
                <span className="text-sm" style={{
                  color: '#E7B008'
                }}>Special merchandise discounts</span>
              </div>
            </div>
          </div>

          <div className="border border-[#BB6EFF]/50 rounded-lg p-6" style={{
            backgroundColor: 'rgba(96, 35, 200, 0.85)',
            backdropFilter: 'blur(8px)'
          }}>
            <h3 className="font-bold text-lg mb-3" style={{
              color: '#BB6EFF'
            }}>Next Room Member</h3>
            <p className="text-sm mb-4" style={{
              color: '#BB6EFF'
            }}>
              Upgrade to Next Room Member status by booking your first paranormal adventure and unlock even more exclusive benefits!
            </p>
            <div className="flex items-center space-x-3">
              <Check className="w-5 h-5" style={{
                color: '#BB6EFF'
              }} />
              <span className="text-sm font-medium" style={{
                color: '#BB6EFF'
              }}>Priority booking for limited events</span>
            </div>
          </div>

          <div className="text-center space-y-4">
            <Link to="/login" onClick={onClose}>
              <Button size="lg" className="text-sm px-6 py-3" style={{
                backgroundColor: '#403514',
                color: '#E7B008'
              }}>
                <Crown className="w-5 h-5 mr-2" />
                Join Paranormal Community
              </Button>
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MembershipModal;
