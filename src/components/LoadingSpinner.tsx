import { Skeleton } from '@/components/ui/skeleton';

interface LoadingSpinnerProps {
  variant?: 'page' | 'card' | 'table' | 'inline';
  className?: string;
}

export const LoadingSpinner = ({ variant = 'page', className = '' }: LoadingSpinnerProps) => {
  if (variant === 'page') {
    return (
      <div className={`min-h-screen bg-background flex items-center justify-center ${className}`}>
        <div className="space-y-4 w-full max-w-md p-4">
          <Skeleton className="h-8 w-3/4 mx-auto" />
          <Skeleton className="h-4 w-1/2 mx-auto" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className={`space-y-4 p-6 ${className}`}>
        <Skeleton className="h-6 w-1/3" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    );
  }

  if (variant === 'table') {
    return (
      <div className={`space-y-3 ${className}`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex space-x-4">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-4 w-1/5" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`animate-spin rounded-full h-8 w-8 border-b-2 border-primary ${className}`} />
  );
};

export default LoadingSpinner;