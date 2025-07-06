
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ActivitySummary from "./ActivitySummary";

interface GuestCommentsViewProps {
  commentCount: number;
  reactionCount: number;
}

const GuestCommentsView = ({ commentCount, reactionCount }: GuestCommentsViewProps) => {
  return (
    <div className="space-y-4">
      <ActivitySummary 
        reactionCount={reactionCount} 
        commentCount={commentCount} 
      />
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-muted-foreground">
          <MessageCircle className="w-4 h-4" />
          <span className="text-sm">{commentCount} comments</span>
        </div>
      </div>
      <div className="bg-muted/20 rounded-lg p-4 text-center">
        <p className="text-muted-foreground text-sm">
          Please <Button variant="link" className="p-0 h-auto text-primary" onClick={() => window.location.href = '/login'}>log in</Button> to leave comments and reactions.
        </p>
      </div>
    </div>
  );
};

export default GuestCommentsView;
