import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navigation from "@/components/Navigation";
import DashboardSidebar from "@/components/DashboardSidebar";
import { ArrowLeft, Plus, Bell, Calendar, Clock, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const AdminEventUpdates = () => {
  const [isAddingUpdate, setIsAddingUpdate] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState("");
  const [updateTitle, setUpdateTitle] = useState("");
  const [updateContent, setUpdateContent] = useState("");
  const [updateType, setUpdateType] = useState("general");
  const { toast } = useToast();

  // Mock events data
  const events = [
    { id: "1", title: "Tasmania Paranormal Getaway", date: "12 February, 2026" },
    { id: "2", title: "USA Paranormal Road Trip", date: "6 November, 2026" },
  ];

  // Mock existing updates
  const existingUpdates = [
    {
      id: 1,
      title: "Weather Update - Tasmania Tour",
      content: "Great news! The weather forecast for our Tasmania Paranormal Getaway looks perfect.",
      eventTitle: "Tasmania Paranormal Getaway",
      date: "5 January, 2026",
      type: "weather",
      customers: 15
    },
    {
      id: 2,
      title: "New Location Added - Port Arthur",
      content: "We've added an exclusive after-hours investigation at Port Arthur Historic Site.",
      eventTitle: "Tasmania Paranormal Getaway",
      date: "28 December, 2025",
      type: "itinerary",
      customers: 15
    }
  ];

  const handleSubmitUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedEvent || !updateTitle || !updateContent) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // Handle submission logic here
    console.log("Submitting update:", {
      eventId: selectedEvent,
      title: updateTitle,
      content: updateContent,
      type: updateType
    });

    toast({
      title: "Update Sent",
      description: "Event update has been sent to all registered customers.",
    });

    // Reset form
    setSelectedEvent("");
    setUpdateTitle("");
    setUpdateContent("");
    setUpdateType("general");
    setIsAddingUpdate(false);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'weather':
        return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
      case 'itinerary':
        return 'bg-green-500/20 text-green-500 border-green-500/30';
      case 'equipment':
        return 'bg-purple-500/20 text-purple-500 border-purple-500/30';
      default:
        return 'bg-primary/20 text-primary border-primary/30';
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardSidebar />
      <div className="lg:pl-72">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8 animate-fade-in-up">
              <div className="flex items-center">
                <Link to="/admin" className="mr-4">
                  <Button variant="outline" size="sm">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                </Link>
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Event Updates Manager</h1>
                  <p className="text-muted-foreground">Send updates and announcements to event participants</p>
                </div>
              </div>
              
              <Button 
                onClick={() => setIsAddingUpdate(true)}
                className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
              >
                <Plus className="w-4 h-4 mr-2" />
                New Update
              </Button>
            </div>

            {/* Add Update Form */}
            {isAddingUpdate && (
              <Card className="bg-card border-border mb-8 animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Create New Event Update</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmitUpdate} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="event">Select Event *</Label>
                        <Select value={selectedEvent} onValueChange={setSelectedEvent}>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose an event" />
                          </SelectTrigger>
                          <SelectContent>
                            {events.map((event) => (
                              <SelectItem key={event.id} value={event.id}>
                                {event.title} - {event.date}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="type">Update Type</Label>
                        <Select value={updateType} onValueChange={setUpdateType}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General</SelectItem>
                            <SelectItem value="weather">Weather</SelectItem>
                            <SelectItem value="itinerary">Itinerary</SelectItem>
                            <SelectItem value="equipment">Equipment</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="title">Update Title *</Label>
                      <Input
                        id="title"
                        placeholder="Enter update title"
                        value={updateTitle}
                        onChange={(e) => setUpdateTitle(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="content">Update Content *</Label>
                      <Textarea
                        id="content"
                        placeholder="Enter the update message for customers"
                        value={updateContent}
                        onChange={(e) => setUpdateContent(e.target.value)}
                        rows={4}
                        required
                      />
                    </div>
                    
                    <div className="flex space-x-4">
                      <Button type="submit" className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]">
                        <Send className="w-4 h-4 mr-2" />
                        Send Update
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setIsAddingUpdate(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Existing Updates */}
            <Card className="bg-card border-border animate-fade-in-up">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Recent Updates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {existingUpdates.map((update) => (
                    <div key={update.id} className="flex items-start justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="flex-shrink-0 mt-1">
                          <Bell className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-medium text-foreground">{update.title}</h3>
                            <Badge className={`text-xs ${getTypeColor(update.type)} border`}>
                              {update.type.charAt(0).toUpperCase() + update.type.slice(1)}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{update.content}</p>
                          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                            <span>{update.eventTitle}</span>
                            <span>•</span>
                            <span>{update.date}</span>
                            <span>•</span>
                            <span>{update.customers} customers notified</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminEventUpdates;
