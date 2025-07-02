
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
    <div className="min-h-screen bg-background text-foreground">
      <VerticalSidebar />
      <div>
        <Navigation />
        <div className="pt-20">
          <HeroSection />
          <ContentBlocks />
          
          {/* Display Events if any exist - showing only the main event cards */}
          {events.length > 0 && (
            <section className="py-16 px-6">
              <div className="max-w-6xl mx-auto">
                <h2 className="font-bold text-foreground mb-8 text-center text-4xl">Upcoming Events</h2>
                <div className="grid gap-8 max-w-4xl mx-auto">
                  {events.map(event => (
                    <div key={event.id} className="bg-card border border-border rounded-lg p-6 shadow-sm">
                      <h3 className="text-2xl font-bold text-foreground mb-4">{event.title}</h3>
                      <p className="text-muted-foreground mb-4">{event.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <span className="text-muted-foreground">
                          <strong>Location:</strong> {event.location}
                        </span>
                        <span className="text-muted-foreground">
                          <strong>Date:</strong> {new Date(event.start_date).toLocaleDateString()}
                        </span>
                        {event.price && (
                          <span className="text-muted-foreground">
                            <strong>Price:</strong> ${event.price}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
          
          {/* Tasmania Event Section with Community Engagement */}
          <TasmaniaEventSectionWithEngagement />
          
          {/* USA Event Section with Community Engagement */}
          <div className="mt-16">
            <USAEventSectionWithEngagement />
          </div>
          
          <Footer />
        </div>
      </div>

      {/* Interest Forms */}
      <TasmaniaInterestForm isOpen={showTasmaniaForm} onClose={() => setShowTasmaniaForm(false)} />
      <USAInterestForm isOpen={showUSAForm} onClose={() => setShowUSAForm(false)} />
    </div>
  );
};

export default Index;
