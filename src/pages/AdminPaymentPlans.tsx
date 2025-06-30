
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit, Trash2, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const AdminPaymentPlans = () => {
  const [deletingEventId, setDeletingEventId] = useState<string | null>(null);

  // Mock data - replace with actual data from your backend
  const mockEvents = [
    {
      id: "1",
      name: "Tasmania Paranormal Getaway",
      startDate: "12th February, 2026",
      endDate: "16th February, 2026",
      price: 2400,
      registrations: 15,
      maxRegistrations: 20,
      status: "Active"
    },
    {
      id: "2", 
      name: "USA Paranormal Road Trip",
      startDate: "6th November, 2026",
      endDate: "13th November, 2026",
      price: 3200,
      registrations: 8,
      maxRegistrations: 15,
      status: "Active"
    }
  ];

  const handleEditEvent = (eventId: string) => {
    console.log("Editing event:", eventId);
    // TODO: Implement edit functionality
  };

  const handleDeleteEvent = (eventId: string) => {
    setDeletingEventId(eventId);
  };

  const confirmDelete = () => {
    if (deletingEventId) {
      console.log("Deleting event:", deletingEventId);
      // TODO: Implement actual delete functionality
      setDeletingEventId(null);
    }
  };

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
                <h1 className="text-3xl font-bold text-foreground mb-2">Payment Plans</h1>
                <p className="text-muted-foreground">Manage event payment plans and registrations</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Active Events</h2>
            
            <div className="grid gap-6">
              {mockEvents.map((event) => (
                <Card key={event.id} className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{event.name}</h3>
                        <p className="text-muted-foreground">{event.startDate} - {event.endDate}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Link to="/admin/active-events">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-2" />
                            View Registrations
                          </Button>
                        </Link>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleEditEvent(event.id)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                          onClick={() => handleDeleteEvent(event.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Price</p>
                        <p className="font-semibold text-foreground">AUD ${event.price}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Registrations</p>
                        <p className="font-semibold text-foreground">{event.registrations}/{event.maxRegistrations}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Status</p>
                        <span className="px-2 py-1 rounded-full text-xs bg-green-500/20 text-green-500">
                          {event.status}
                        </span>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Availability</p>
                        <p className="font-semibold text-foreground">
                          {event.maxRegistrations - event.registrations} spots left
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingEventId} onOpenChange={() => setDeletingEventId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Event</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this event? This action cannot be undone and will remove all associated registrations.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete Event
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      <Footer />
    </div>
  );
};

export default AdminPaymentPlans;
