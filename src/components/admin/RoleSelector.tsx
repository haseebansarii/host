import { Button } from "@/components/ui/button";

interface RoleSelectorProps {
  currentRole: string;
  isCurrentUser: boolean;
  onRoleChange: (role: string) => void;
}

export const RoleSelector = ({ currentRole, isCurrentUser, onRoleChange }: RoleSelectorProps) => {
  if (isCurrentUser) {
    return (
      <div className="flex space-x-2">
        <Button
          size="sm"
          variant="default"
          disabled
          className="min-w-[120px]"
        >
          Level 4 - Super Admin
        </Button>
        <span className="text-sm text-muted-foreground self-center">
          Full system access
        </span>
      </div>
    );
  }

  return (
    <div className="flex space-x-2">
      <Button
        size="sm"
        variant={currentRole === 'trusted_entity' ? 'default' : 'outline'}
        onClick={() => onRoleChange('trusted_entity')}
        className="min-w-[120px]"
        title="Level 1: Read-only observer (no editing powers)"
      >
        Level 1 - Viewer
      </Button>
      <Button
        size="sm"
        variant={currentRole === 'phantom_moderator' ? 'default' : 'outline'}
        onClick={() => onRoleChange('phantom_moderator')}
        className="min-w-[120px]"
        title="Level 2: Can moderate community content (comments, posts)"
      >
        Level 2 - Moderator
      </Button>
      <Button
        size="sm"
        variant={currentRole === 'spectral_admin' ? 'default' : 'outline'}
        onClick={() => onRoleChange('spectral_admin')}
        className="min-w-[120px]"
        title="Level 3: Can manage events, polls, and settings"
      >
        Level 3 - Admin
      </Button>
      <Button
        size="sm"
        variant="outline"
        disabled
        className="min-w-[120px] opacity-50"
        title="Level 4: Full system access (Rob only)"
      >
        Level 4 - Super Admin
      </Button>
    </div>
  );
};