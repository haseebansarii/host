
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ContentBlocks from "@/components/ContentBlocks";
import VerticalSidebar from "@/components/VerticalSidebar";
import TasmaniaEventSectionWithEngagement from "@/components/TasmaniaEventSectionWithEngagement";
import USAEventSectionWithEngagement from "@/components/USAEventSectionWithEngagement";
import TasmaniaInterestForm from "@/components/TasmaniaInterestForm";
import USAInterestForm from "@/components/USAInterestForm";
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
        const {
          data: existingEvents,
          error
        } = await supabase.from('events').select('id').limit(1);
        if (error) {
          console.error('Error checking events:', error);
          return;
        }

        // Only add mock events if none exist
        if (!existingEvents || existingEvents.length === 0) {
          const mockEvents = [{
            title: "Haunted Prison Investigation",
            description: "Join us for an overnight investigation at one of Australia's most haunted former prisons. Experience the paranormal activity that has been reported for decades in this historic location. Bring your courage and an open mind as we explore the dark corridors and cells where spirits are said to still roam.",
            location: "Old Melbourne Gaol, Victoria",
            start_date: "2025-03-15",
            end_date: "2025-03-16",
            event_type: "paranormal_investigation",
            status: "published"
          }, {
            title: "Ghost Tour & Séance Experience",
            description: "A spine-chilling evening combining a guided ghost tour with a traditional séance session. Led by experienced paranormal investigators, you'll learn about the ghostly residents and attempt to communicate with spirits using authentic Victorian-era techniques. Not for the faint of heart!",
            location: "Beechworth Historic Precinct, Victoria",
            start_date: "2025-04-22",
            end_date: "2025-04-22",
            event_type: "ghost_tour",
            status: "published"
          }];
          const {
            error: insertError
          } = await supabase.from('events').insert(mockEvents);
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
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <VerticalSidebar />
      <div className="flex-1 flex flex-col">
        <Navigation />
        <main className="flex-1">
          <HeroSection />
          <ContentBlocks />
          
          {/* Tasmania Event Section with Community Engagement */}
          <TasmaniaEventSectionWithEngagement />
          
          {/* USA Event Section with Community Engagement */}
          <div className="mt-16">
            <USAEventSectionWithEngagement />
          </div>
        </main>
        
        <Footer />
      </div>

      {/* Interest Forms */}
      <TasmaniaInterestForm isOpen={showTasmaniaForm} onClose={() => setShowTasmaniaForm(false)} />
      <USAInterestForm isOpen={showUSAForm} onClose={() => setShowUSAForm(false)} />
    </div>
  );
};

export default Index;
