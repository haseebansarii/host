import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft, Plus, GripVertical, Trash2, Clock, Save } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  description: string;
  type: string;
}

interface ItineraryDay {
  day: number;
  date: string;
  title: string;
  items: ItineraryItem[];
}

const AdminEventItinerary = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([
    {
      day: 1,
      date: "2026-02-12",
      title: "Arrival Day",
      items: [
        {
          id: "1",
          time: "14:00",
          title: "Check-in",
          description: "Hotel check-in and welcome briefing",
          type: "accommodation"
        }
      ]
    }
  ]);

  const [newItem, setNewItem] = useState({
    time: "",
    title: "",
    description: "",
    type: "activity"
  });

  const addDay = () => {
    const newDay: ItineraryDay = {
      day: itinerary.length + 1,
      date: "",
      title: `Day ${itinerary.length + 1}`,
      items: []
    };
    setItinerary([...itinerary, newDay]);
  };

  const addItemToDay = (dayIndex: number) => {
    if (!newItem.title.trim()) return;
    
    const item: ItineraryItem = {
      id: Date.now().toString(),
      ...newItem
    };
    
    const updatedItinerary = [...itinerary];
    updatedItinerary[dayIndex].items.push(item);
    setItinerary(updatedItinerary);
    
    // Reset form
    setNewItem({
      time: "",
      title: "",
      description: "",
      type: "activity"
    });
  };

  const removeItem = (dayIndex: number, itemId: string) => {
    const updatedItinerary = [...itinerary];
    updatedItinerary[dayIndex].items = updatedItinerary[dayIndex].items.filter(
      item => item.id !== itemId
    );
    setItinerary(updatedItinerary);
  };

  const handleSave = () => {
    console.log("Saving itinerary:", itinerary);
    toast({
      title: "Itinerary saved!",
      description: "Event itinerary has been updated successfully.",
    });
    navigate("/admin/events");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div className="flex items-center">
              <Link to="/admin/events" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Events
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Event Itinerary Builder</h1>
                <p className="text-muted-foreground">Create detailed day-by-day itineraries</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button onClick={addDay} variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Add Day
              </Button>
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />
                Save Itinerary
              </Button>
            </div>
          </div>

          <div className="space-y-8">
            {itinerary.map((day, dayIndex) => (
              <Card key={day.day} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">
                    Day {day.day}: {day.title}
                  </CardTitle>
                  <div className="flex items-center space-x-4">
                    <Input
                      placeholder="Date (YYYY-MM-DD)"
                      value={day.date}
                      onChange={(e) => {
                        const updated = [...itinerary];
                        updated[dayIndex].date = e.target.value;
                        setItinerary(updated);
                      }}
                      className="w-48"
                    />
                    <Input
                      placeholder="Day title"
                      value={day.title}
                      onChange={(e) => {
                        const updated = [...itinerary];
                        updated[dayIndex].title = e.target.value;
                        setItinerary(updated);
                      }}
                      className="flex-1"
                    />
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Existing Items */}
                  <div className="space-y-4">
                    {day.items.map((item) => (
                      <div key={item.id} className="flex items-start space-x-4 p-4 rounded-lg bg-muted/20 border">
                        <GripVertical className="w-5 h-5 text-muted-foreground cursor-move mt-1" />
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 flex-shrink-0">
                          <Clock className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-semibold text-primary">{item.time}</span>
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              item.type === 'activity' ? 'bg-blue-500/20 text-blue-500' :
                              item.type === 'accommodation' ? 'bg-green-500/20 text-green-500' :
                              item.type === 'transfer' ? 'bg-purple-500/20 text-purple-500' :
                              'bg-muted/50 text-muted-foreground'
                            }`}>
                              {item.type}
                            </span>
                          </div>
                          <h4 className="font-semibold text-foreground">{item.title}</h4>
                          <p className="text-muted-foreground text-sm">{item.description}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(dayIndex, item.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  {/* Add New Item Form */}
                  <Card className="bg-muted/10 border-dashed">
                    <CardHeader>
                      <CardTitle className="text-lg">Add New Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <Label htmlFor={`time-${dayIndex}`}>Time</Label>
                          <Input
                            id={`time-${dayIndex}`}
                            type="time"
                            value={newItem.time}
                            onChange={(e) => setNewItem({...newItem, time: e.target.value})}
                          />
                        </div>
                        <div>
                          <Label htmlFor={`type-${dayIndex}`}>Type</Label>
                          <Select value={newItem.type} onValueChange={(value) => setNewItem({...newItem, type: value})}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="activity">Activity</SelectItem>
                              <SelectItem value="accommodation">Accommodation</SelectItem>
                              <SelectItem value="transfer">Transfer</SelectItem>
                              <SelectItem value="meal">Meal</SelectItem>
                              <SelectItem value="briefing">Briefing</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor={`title-${dayIndex}`}>Title</Label>
                          <Input
                            id={`title-${dayIndex}`}
                            value={newItem.title}
                            onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                            placeholder="Activity title"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`description-${dayIndex}`}>Description</Label>
                          <Textarea
                            id={`description-${dayIndex}`}
                            value={newItem.description}
                            onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                            placeholder="Activity description"
                            rows={3}
                          />
                        </div>
                      </div>
                      <Button 
                        onClick={() => addItemToDay(dayIndex)}
                        className="mt-4"
                        disabled={!newItem.title.trim()}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Activity
                      </Button>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminEventItinerary;
