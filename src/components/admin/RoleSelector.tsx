import { Button } from "@/components/ui/button";

interface RoleSelectorProps {
  currentRole: string;
  isCurrentUser: boolean;
  onRoleChange: (role: string) => void;
}

export const RoleSelector = ({ currentRole, isCurrentUser, onRoleChange }: RoleSelectorProps) => {
  return (
    <div className="flex space-x-2">
      <Button
        size="sm"
        variant={currentRole === 'trusted_entity' ? 'default' : 'outline'}
        onClick={() => !isCurrentUser && onRoleChange('trusted_entity')}
        disabled={isCurrentUser}
        className="min-w-[120px]"
        title="Level 1: Read-only observer"
      >
        Level 1 - Viewer
      </Button>
      <Button
        size="sm"
        variant={currentRole === 'phantom_moderator' ? 'default' : 'outline'}
        onClick={() => !isCurrentUser && onRoleChange('phantom_moderator')}
        disabled={isCurrentUser}
        className="min-w-[120px]"
        title="Level 2: Can moderate community content"
      >
        Level 2 - Moderator
      </Button>
      <Button
        size="sm"
        variant={currentRole === 'spectral_admin' ? 'default' : 'outline'}
        onClick={() => !isCurrentUser && onRoleChange('spectral_admin')}
        disabled={isCurrentUser}
        className="min-w-[120px]"
        title="Level 3: Can manage events, polls, and settings"
      >
        Level 3 - Admin
      </Button>
      <Button
        size="sm"
        variant={currentRole === 'supernatural_overlord' ? 'default' : 'outline'}
        onClick={() => !isCurrentUser && onRoleChange('supernatural_overlord')}
        disabled={isCurrentUser || currentRole !== 'supernatural_overlord'}
        className="min-w-[120px]"
        title="Level 4: Full system access"
      >
        Level 4 - Super Admin
      </Button>
    </div>
  );
};