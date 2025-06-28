
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import VerticalSidebar from "@/components/VerticalSidebar";
import { useEventData } from "@/hooks/useEventData";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Events = () => {
  const { 
    events, 
    reactionCounts, 
    userReactions, 
    commentCounts, 
    refreshData 
  } = useEventData();
  
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if user came from dashboard
  const showBackButton = location.state?.from === '/dashboard';

  const handleBack = () => {
    if (location.state?.from) {
      navigate(location.state.from);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {!isMobile && <VerticalSidebar />}
      <div className={`${!isMobile ? 'md:ml-16' : ''} flex flex-col flex-1`}>
        <Navigation />
        
        <div className="flex-1 px-6 py-16">
          <div className="max-w-4xl mx-auto">
            {showBackButton && (
              <div className="mb-6">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleBack}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Dashboard</span>
                </Button>
              </div>
            )}
            
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Events</h1>
              <p className="text-xl text-muted-foreground">Discover our upcoming paranormal adventures</p>
            </div>
            
            <div className="space-y-8">
              {events.map((event) => (
                <div key={event.id} className="bg-card rounded-lg">
                  <EventCard
                    event={event}
                    reactionCounts={reactionCounts}
                    userReactions={userReactions}
                    commentCounts={commentCounts}
                    onReactionUpdate={refreshData}
                    onCommentUpdate={refreshData}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default Events;
