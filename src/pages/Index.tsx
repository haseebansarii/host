
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ContentBlocks from "@/components/ContentBlocks";
import VerticalSidebar from "@/components/VerticalSidebar";
import TasmaniaInterestForm from "@/components/TasmaniaInterestForm";
import USAInterestForm from "@/components/USAInterestForm";
import UnifiedEventCard from "@/components/UnifiedEventCard";
import GroupTravelCard from "@/components/GroupTravelCard";
import { useEventData } from "@/hooks/useEventData";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const [showTasmaniaForm, setShowTasmaniaForm] = useState(false);
  const [showUSAForm, setShowUSAForm] = useState(false);
  const { 
    events, 
    reactionCounts, 
    userReactions, 
    commentCounts, 
    refreshData 
  } = useEventData();

  // Add mock events for testing if none exist
  useEffect(() => {
    const addMockEvents = async () => {
      try {
        // Check if events already exist
        const { data: existingEvents, error } = await supabase
          .from('events')
          .select('id')
          .limit(1);
        
        if (error) {
          console.error('Error checking events:', error);
          return;
        }

        // Only add mock events if none exist
        if (!existingEvents || existingEvents.length === 0) {
          const mockEvents = [
            {
              title: "Haunted Prison Investigation",
              description: "Join us for an overnight investigation at one of Australia's most haunted former prisons. Experience the paranormal activity that has been reported for decades in this historic location. Bring your courage and an open mind as we explore the dark corridors and cells where spirits are said to still roam.",
              location: "Old Melbourne Gaol, Victoria",
              start_date: "2025-03-15",
              end_date: "2025-03-16",
              event_type: "paranormal_investigation",
              status: "published"
            },
            {
              title: "Ghost Tour & Séance Experience",
              description: "A spine-chilling evening combining a guided ghost tour with a traditional séance session. Led by experienced paranormal investigators, you'll learn about the ghostly residents and attempt to communicate with spirits using authentic Victorian-era techniques. Not for the faint of heart!",
              location: "Beechworth Historic Precinct, Victoria",
              start_date: "2025-04-22",
              end_date: "2025-04-22",
              event_type: "ghost_tour",
              status: "published"
            }
          ];

          const { error: insertError } = await supabase
            .from('events')
            .insert(mockEvents);

          if (insertError) {
            console.error('Error inserting mock events:', insertError);
          } else {
            console.log('Mock events added successfully');
            // Refresh the data to show the new events
            setTimeout(refreshData, 1000);
          }
        }
      } catch (error) {
        console.error('Error in addMockEvents:', error);
      }
    };

    addMockEvents();
  }, [refreshData]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <VerticalSidebar />
      <div>
        <Navigation />
        <div className="pt-20">
          <HeroSection />
          
          {/* Group Travel Card */}
          <GroupTravelCard />
          
          <ContentBlocks />
          
          {/* Upcoming Events Section with Unified Cards */}
          <section className="py-16 px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="font-bold text-foreground mb-8 text-center text-4xl">Upcoming Events</h2>
              <div className="grid gap-8 max-w-4xl mx-auto">
                {/* Tasmania Event - First (Feb 12, 2026) */}
                <UnifiedEventCard 
                  event={{
                    id: 'tasmania-event',
                    title: 'Tasmania Paranormal Getaway',
                    description: 'Dive deep into Tasmania\'s historic and haunted past with overnight stays and investigations at some of Australia\'s most notorious paranormal locations.',
                    location: 'Tasmania, Australia',
                    start_date: '2026-02-12',
                    end_date: '2026-02-16',
                    image_url: '/lovable-uploads/dc6830c2-673d-44ae-babf-9420c6ef35f3.png',
                    highlights: [
                      'Port Arthur Historic Site Ghost Tour',
                      'Willow Court Asylum Investigation',
                      'Richmond Gaol Exploration',
                      'Hobart Penitentiary Investigation',
                      'Celebration Group Dinner'
                    ]
                  }}
                  reactionCounts={reactionCounts}
                  userReactions={userReactions}
                  commentCounts={commentCounts}
                  onReactionUpdate={refreshData}
                  onCommentUpdate={refreshData}
                  onWaitlistClick={() => setShowTasmaniaForm(true)}
                />
                
                {/* USA Event - Second (Nov 6, 2026) */}
                <UnifiedEventCard 
                  event={{
                    id: 'usa-event',
                    title: 'American Paranormal Road Trip',
                    description: 'Explore America\'s most legendary haunted destinations on this journey through the country\'s darkest paranormal hotspots.',
                    location: 'United States',
                    start_date: '2026-11-06',
                    end_date: '2026-11-18',
                    image_url: '/lovable-uploads/8eb07609-de9a-4995-ba0f-7abd0f77a8a9.png',
                    highlights: [
                      'USS Hornet (Overnight)',
                      'Old Washoe Club, Virginia City (Overnight)',
                      'Mizpah Hotel, Tonopah (2 nights)',
                      'Goldfield High School',
                      'Alcatraz Prison, San Francisco'
                    ]
                  }}
                  reactionCounts={reactionCounts}
                  userReactions={userReactions}
                  commentCounts={commentCounts}
                  onReactionUpdate={refreshData}
                  onCommentUpdate={refreshData}
                  onWaitlistClick={() => setShowUSAForm(true)}
                />
                
                {/* Display database events if any exist */}
                {events.map(event => (
                  <UnifiedEventCard 
                    key={event.id}
                    event={{
                      ...event,
                      highlights: []
                    }}
                    reactionCounts={reactionCounts}
                    userReactions={userReactions}
                    commentCounts={commentCounts}
                    onReactionUpdate={refreshData}
                    onCommentUpdate={refreshData}
                    onWaitlistClick={() => {}}
                  />
                ))}
              </div>
            </div>
          </section>
          
          <Footer />
        </div>
      </div>

      {/* Interest Forms */}
      <TasmaniaInterestForm 
        isOpen={showTasmaniaForm} 
        onClose={() => setShowTasmaniaForm(false)} 
      />
      <USAInterestForm 
        isOpen={showUSAForm} 
        onClose={() => setShowUSAForm(false)} 
      />
    </div>
  );
};

export default Index;
