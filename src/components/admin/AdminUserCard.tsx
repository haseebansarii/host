import { Mail, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { formatAustralianDate } from "@/utils/dateFormat";
import { RoleSelector } from "./RoleSelector";

interface AdminUser {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
  role: string;
}

interface AdminUserCardProps {
  adminUser: AdminUser;
  currentUserId?: string;
  onRoleUpdate: (userId: string, newRole: string) => void;
  onRemoveUser: (userId: string) => void;
}

export const AdminUserCard = ({ adminUser, currentUserId, onRoleUpdate, onRemoveUser }: AdminUserCardProps) => {
  const isCurrentUser = adminUser.id === currentUserId;

  return (
    <div className="p-6 border rounded-lg hover:bg-accent/30 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-4">
          {/* User Info Row */}
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Name</div>
              <div className="font-semibold">{adminUser.full_name}</div>
              {isCurrentUser && (
                <div className="text-xs text-primary mt-1">(You)</div>
              )}
            </div>
            
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Email</div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  {isCurrentUser ? 'rob@athleticahq.com.au' : 'admin@ghosttrails.com.au'}
                </span>
              </div>
            </div>
            
            <div>
              <div className="text-sm font-medium text-muted-foreground mb-1">Member Since</div>
              <div className="text-sm">
                {formatAustralianDate(adminUser.created_at)}
              </div>
            </div>
          </div>
          
          {/* Role Selection Buttons */}
          <div>
            <div className="text-sm font-medium text-muted-foreground mb-2">Access Level</div>
            <RoleSelector
              currentRole={adminUser.role}
              isCurrentUser={isCurrentUser}
              onRoleChange={(newRole) => onRoleUpdate(adminUser.id, newRole)}
            />
          </div>
        </div>

        {/* Remove Button */}
        {!isCurrentUser && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                <X className="w-4 h-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Remove Admin Access</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to remove all admin privileges from {adminUser.full_name}? 
                  This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction 
                  onClick={() => onRemoveUser(adminUser.id)}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Remove Access
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>
    </div>
  );
};