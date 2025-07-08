import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { formatAustralianDate } from "@/utils/dateFormat";

interface SearchUser {
  id: string;
  full_name: string;
  created_at: string;
}

interface AddUserModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUserAdded: () => void;
  currentUserId?: string;
}

export const AddUserModal = ({ open, onOpenChange, onUserAdded, currentUserId }: AddUserModalProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchUser[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  const searchAllUsers = async (query: string) => {
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, full_name, created_at')
        .or(`full_name.ilike.%${query}%`);

      if (profiles) {
        setSearchResults(profiles);
      }
    } catch (error) {
      console.error('Error searching users:', error);
      toast({
        title: "Error searching users",
        description: "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchAllUsers(searchQuery);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const addUserToAdmin = async (userId: string, role: string) => {
    try {
      const { error } = await supabase
        .from('admin_roles')
        .upsert({
          user_id: userId,
          role: role as any,
          assigned_by: currentUserId,
          assigned_at: new Date().toISOString()
        });

      if (error) {
        toast({
          title: "Error adding user",
          description: error.message,
          variant: "destructive"
        });
      } else {
        const getRoleLabel = (role: string) => {
          switch (role) {
            case 'supernatural_overlord': return 'Super Admin';
            case 'spectral_admin': return 'Admin';
            case 'phantom_moderator': return 'Moderator';
            case 'trusted_entity': return 'Viewer';
            default: return 'Guest';
          }
        };

        const getRoleNumber = (role: string) => {
          switch (role) {
            case 'supernatural_overlord': return 4;
            case 'spectral_admin': return 3;
            case 'phantom_moderator': return 2;
            case 'trusted_entity': return 1;
            default: return 0;
          }
        };

        toast({
          title: "User added successfully",
          description: `User promoted to Level ${getRoleNumber(role)} - ${getRoleLabel(role)}`
        });
        
        onOpenChange(false);
        setSearchQuery("");
        setSearchResults([]);
        onUserAdded();
      }
    } catch (error) {
      console.error('Error adding user:', error);
      toast({
        title: "Error adding user",
        description: "Please try again later.",
        variant: "destructive"
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Add User to Admin Panel</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative">
            <Input
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
            <Search className="absolute right-3 top-3 w-4 h-4 text-muted-foreground" />
          </div>
          
          {isSearching && (
            <div className="text-center py-4 text-muted-foreground">
              Searching...
            </div>
          )}
          
          {searchResults.length > 0 && (
            <div className="max-h-60 overflow-y-auto space-y-2">
              {searchResults.map((searchUser) => (
                <div
                  key={searchUser.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent"
                >
                  <div>
                    <div className="font-medium">{searchUser.full_name}</div>
                    <div className="text-sm text-muted-foreground">
                      Member since {formatAustralianDate(searchUser.created_at)}
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addUserToAdmin(searchUser.id, 'trusted_entity')}
                      className="text-xs"
                      title="Level 1: Read-only observer"
                    >
                      Level 1 - Viewer
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addUserToAdmin(searchUser.id, 'phantom_moderator')}
                      className="text-xs"
                      title="Level 2: Can moderate community content"
                    >
                      Level 2 - Moderator
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addUserToAdmin(searchUser.id, 'spectral_admin')}
                      className="text-xs"
                      title="Level 3: Can manage events, polls, and settings"
                    >
                      Level 3 - Admin
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {searchQuery.length >= 2 && !isSearching && searchResults.length === 0 && (
            <div className="text-center py-4 text-muted-foreground">
              No users found
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};