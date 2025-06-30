
interface ActivitySummaryProps {
  reactionCount: number;
  commentCount: number;
}

const ActivitySummary = ({ reactionCount, commentCount }: ActivitySummaryProps) => {
  if (reactionCount === 0 && commentCount === 0) return null;

  const parts = [];
  if (reactionCount > 0) {
    parts.push(`${reactionCount} reaction${reactionCount !== 1 ? 's' : ''}`);
  }
  if (commentCount > 0) {
    parts.push(`${commentCount} comment${commentCount !== 1 ? 's' : ''}`);
  }

  return (
    <div className="text-xs text-muted-foreground mb-3">
      {parts.join(', ')}
    </div>
  );
};

export default ActivitySummary;
