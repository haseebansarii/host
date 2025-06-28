import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar as CalendarIcon, ArrowLeft, Plus, Edit, Trash2, Copy, ChevronRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const AdminEvents = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    startDate: null,
    endDate: null,
    retailPrice: "",
    salePrice: "",
    status: "Draft"
  });

  const mockEvents = [
    {
      id: 1,
      name: "Tasmania Paranormal Getaway",
      startDate: "2026-02-12",
      endDate: "2026-02-16",
      retailPrice: 2400,
      salePrice: null,
      status: "Active"
    },
    {
      id: 2,
      name: "USA Paranormal Road Trip",
      startDate: "2026-11-06",
      endDate: "2026-11-13",
      retailPrice: 3200,
      salePrice: 2800,
      status: "Active"
    }
  ];

  const handleSave = () => {
    console.log("Saving event:", formData);
    setShowCreateForm(false);
    setEditingEvent(null);
    setFormData({
      name: "",
      startDate: null,
      endDate: null,
      retailPrice: "",
      salePrice: "",
      status: "Draft"
    });
  };

  const handleAddToStore = () => {
    console.log("Adding event to store:", formData);
    handleSave();
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      name: event.name,
      startDate: new Date(event.startDate),
      endDate: new Date(event.endDate),
      retailPrice: event.retailPrice.toString(),
      salePrice: event.salePrice ? event.salePrice.toString() : "",
      status: event.status
    });
    setShowCreateForm(true);
  };

  const handleDuplicate = (event) => {
    setFormData({
      name: `${event.name} (Copy)`,
      startDate: new Date(event.startDate),
      endDate: new Date(event.endDate),
      retailPrice: event.retailPrice.toString(),
      salePrice: event.salePrice ? event.salePrice.toString() : "",
      status: "Draft"
    });
    setShowCreateForm(true);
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
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Event Management</h1>
                <p className="text-muted-foreground">Create and manage paranormal events</p>
              </div>
            </div>
            <Button onClick={() => setShowCreateForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create New Event
            </Button>
          </div>

          {showCreateForm && (
            <Card className="bg-card border-border mb-8">
              <CardHeader>
                <CardTitle>{editingEvent ? "Edit Event" : "Create New Event"}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="eventName">Event Name</Label>
                    <Input
                      id="eventName"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Enter event name"
                    />
                  </div>
                  
                  <div>
                    <Label>Status</Label>
                    <select 
                      className="w-full p-2 border border-border rounded-md bg-background"
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                    >
                      <option value="Draft">Draft</option>
                      <option value="Active">Active</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label>Start Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !formData.startDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {formData.startDate ? format(formData.startDate, "PPP") : "Pick start date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={formData.startDate}
                          onSelect={(date) => setFormData({...formData, startDate: date})}
                          initialFocus
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  
                  <div>
                    <Label>End Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !formData.endDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {formData.endDate ? format(formData.endDate, "PPP") : "Pick end date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={formData.endDate}
                          onSelect={(date) => setFormData({...formData, endDate: date})}
                          initialFocus
                          className="pointer-events-auto"
                          defaultMonth={formData.startDate || new Date()}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="retailPrice">Retail Price (AUD $)</Label>
                    <Input
                      id="retailPrice"
                      type="number"
                      value={formData.retailPrice}
                      onChange={(e) => setFormData({...formData, retailPrice: e.target.value})}
                      placeholder="0.00"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="salePrice">Sale Price (AUD $) - Optional</Label>
                    <Input
                      id="salePrice"
                      type="number"
                      value={formData.salePrice}
                      onChange={(e) => setFormData({...formData, salePrice: e.target.value})}
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button onClick={handleSave}>Save</Button>
                  <Button onClick={handleAddToStore} variant="outline">Save & Add to Store</Button>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setShowCreateForm(false);
                      setEditingEvent(null);
                      setFormData({
                        name: "",
                        startDate: null,
                        endDate: null,
                        retailPrice: "",
                        salePrice: "",
                        status: "Draft"
                      });
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Events</h2>
            
            <div className="grid gap-6">
              {mockEvents.map((event) => (
                <Card key={event.id} className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">{event.name}</h3>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          event.status === 'Active' 
                            ? 'bg-green-500/20 text-green-500' 
                            : 'bg-muted/20 text-muted-foreground'
                        }`}>
                          {event.status}
                        </span>
                        <Link to={`/admin/events/itinerary/${event.id}`}>
                          <Button size="sm" variant="outline">
                            <MapPin className="w-4 h-4 mr-1" />
                            Build Itinerary
                          </Button>
                        </Link>
                        <Button size="sm" variant="outline" onClick={() => handleEdit(event)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleDuplicate(event)}>
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Start Date</p>
                        <p>{format(new Date(event.startDate), "PPP")}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">End Date</p>
                        <p>{format(new Date(event.endDate), "PPP")}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Retail Price</p>
                        <p>${event.retailPrice}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Sale Price</p>
                        <p>{event.salePrice ? `$${event.salePrice}` : 'Not set'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminEvents;
