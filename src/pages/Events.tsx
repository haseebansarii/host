
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import VerticalSidebar from "@/components/VerticalSidebar";
import { useEventData } from "@/hooks/useEventData";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Events = () => {
  const { 
    events, 
    reactionCounts, 
    userReactions, 
    commentCounts, 
    refreshData 
  } = useEventData();
  
  const isMobile = useIsMobile();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {!isMobile && <VerticalSidebar />}
      <div className={`${!isMobile ? 'md:ml-16' : ''} flex flex-col flex-1`}>
        <Navigation />
        
        <div className="flex-1 px-6 py-16">
          <div className="max-w-4xl mx-auto">
            {/* Back to Dashboard button for logged-in users */}
            {user && (
              <div className="mb-6 animate-fade-in-up">
                <Link to="/dashboard">
                  <Button variant="outline" size="sm" className="flex items-center space-x-2">
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Dashboard</span>
                  </Button>
                </Link>
              </div>
            )}
            
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Events</h1>
              <p className="text-xl text-muted-foreground">Discover our upcoming paranormal adventures</p>
            </div>
            
            <div className="space-y-8">
              {events.map((event) => (
                <div key={event.id} className="bg-card rounded-lg shadow-sm border border-border">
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
