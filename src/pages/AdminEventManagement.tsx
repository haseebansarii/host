import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import EventFormDialog from "@/components/admin/EventFormDialog";

const AdminEventManagement = () => {
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div className="flex items-center">
              <Link to="/admin" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Event Management</h1>
                <p className="text-muted-foreground">Create and manage paranormal events with detailed itineraries</p>
              </div>
            </div>
            
            <Button onClick={() => setShowCreateDialog(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create New Event
            </Button>
          </div>

          <EventFormDialog 
            open={showCreateDialog} 
            onOpenChange={setShowCreateDialog} 
          />

          {/* Existing Events */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Existing Events</h2>
            <div className="text-center py-12 text-muted-foreground">
              <p>No events created yet. Click "Create New Event" to get started.</p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminEventManagement;
