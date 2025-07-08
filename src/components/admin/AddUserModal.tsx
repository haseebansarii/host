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

  const addUserToAdmin = async (userId: string) => {
    try {
      const { error } = await supabase
        .from('admin_roles')
        .upsert({
          user_id: userId,
          role: 'trusted_entity' as any, // Default to Level 1 - Viewer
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
        toast({
          title: "User added successfully",
          description: `User added to admin panel as Level 1 - Viewer`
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
                  <Button
                    size="sm"
                    variant="default"
                    onClick={() => addUserToAdmin(searchUser.id)}
                    className="bg-[#403514] text-[#E7B008] hover:bg-[#403514]/90"
                  >
                    Add User
                  </Button>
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