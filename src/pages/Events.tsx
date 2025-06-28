
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import VerticalSidebar from "@/components/VerticalSidebar";
import { useEventData } from "@/hooks/useEventData";
import { useIsMobile } from "@/hooks/use-mobile";

const Events = () => {
  const { 
    events, 
    reactionCounts, 
    userReactions, 
    commentCounts, 
    refreshData 
  } = useEventData();
  
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {!isMobile && <VerticalSidebar />}
      <div className={`${!isMobile ? 'md:ml-16' : ''} flex flex-col flex-1`}>
        <Navigation />
        
        <div className="flex-1 px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Events</h1>
              <p className="text-xl text-muted-foreground">Discover our upcoming paranormal adventures</p>
            </div>
            
            <div className="space-y-8">
              {events.map((event) => (
                <div key={event.id} className="light:bg-[#FFFFF0] dark:bg-card rounded-lg">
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
