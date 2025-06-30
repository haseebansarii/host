
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

const LoadingFallback = ({ message = "Loading..." }: { message?: string }) => {
  const [showTimeout, setShowTimeout] = useState(false);

  useEffect(() => {
    // Show timeout option after 8 seconds
    const timer = setTimeout(() => {
      setShowTimeout(true);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const handleSafeMode = () => {
    window.location.href = '/?safe=true';
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardContent className="p-8 text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-muted-foreground">{message}</p>
          
          {showTimeout && (
            <div className="pt-4 border-t space-y-3">
              <div className="flex items-center justify-center gap-2 text-amber-600">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">Taking longer than expected?</span>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleSafeMode}
                className="w-full"
              >
                Try Safe Mode
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default LoadingFallback;
