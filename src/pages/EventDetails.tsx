import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Calendar, Moon, Users, ShoppingBag, CreditCard } from "lucide-react";
import { formatAustralianDate } from "@/utils/dateFormat";

const EventDetails = () => {
  const { id } = useParams<{ id: string }>();

  const { data: event, isLoading } = useQuery({
    queryKey: ['event-details', id],
    queryFn: async () => {
      if (!id) throw new Error('Event ID is required');
      
      const { data, error } = await supabase
        .from('events')
        .select(`
          *,
          event_itineraries (
            *,
            itinerary_items (*)
          ),
          event_images (*)
        `)
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!id
  });

  const mockEvent = {
    id: "550e8400-e29b-41d4-a716-446655440001",
    title: "Tasmania Paranormal Getaway",
    description: "Join us for an intensive paranormal investigation in one of Tasmania's most haunted locations. Experience the supernatural with expert guides and state-of-the-art equipment. This exclusive 5-day experience will take you through some of the most haunted sites in Tasmania, including historic Port Arthur, the mysterious Richmond Bridge, and other spine-chilling locations.",
    start_date: "2026-02-12",
    end_date: "2026-02-16",
    location: "Hobart, Richmond, Port Arthur",
    price: 1200,
    currency: "AUD",
    max_registrations: 15,
    status: "live_online",
    event_type: "paranormal",
    inclusions: [
      "4 nights accommodation in historic properties",
      "All meals and refreshments",
      "Professional paranormal equipment provided",
      "Expert guide throughout the experience",
      "Transportation between locations",
      "Evening investigation sessions",
      "Digital photos and evidence review"
    ],
    mockItinerary: [
      {
        id: 1,
        day_number: 1,
        title: "Arrival Day",
        date: "2026-02-12",
        description: "Arrival and orientation",
        itinerary_items: [
          { id: 1, title: "Check-in at Historic Hotel", description: "Settle into your haunted accommodation", start_time: "14:00", end_time: "15:30" },
          { id: 2, title: "Welcome Dinner & Briefing", description: "Meet your fellow investigators and learn about the paranormal equipment", start_time: "18:00", end_time: "21:00" }
        ]
      },
      {
        id: 2,
        day_number: 2,
        title: "Port Arthur Investigation",
        date: "2026-02-13",
        description: "Explore the most haunted site in Australia",
        itinerary_items: [
          { id: 3, title: "Breakfast", description: "Start the day with a hearty meal", start_time: "07:30", end_time: "09:00" },
          { id: 4, title: "Port Arthur Historic Site Tour", description: "Daytime exploration and history lesson", start_time: "10:00", end_time: "16:00" },
          { id: 5, title: "Evening Paranormal Investigation", description: "Ghost hunt in the penitentiary and asylum ruins", start_time: "20:00", end_time: "01:00" }
        ]
      },
      {
        id: 3,
        day_number: 3,
        title: "Richmond Village",
        date: "2026-02-14",
        description: "Australia's oldest bridge and gaol",
        itinerary_items: [
          { id: 6, title: "Richmond Bridge Investigation", description: "Explore the haunted bridge and surrounding area", start_time: "10:00", end_time: "13:00" },
          { id: 7, title: "Richmond Gaol Experience", description: "Step inside Australia's oldest intact gaol", start_time: "14:00", end_time: "17:00" },
          { id: 8, title: "Evidence Review Session", description: "Analyze captured footage and recordings", start_time: "19:00", end_time: "22:00" }
        ]
      }
    ]
  };

  const eventData = event || (id === "550e8400-e29b-41d4-a716-446655440001" ? mockEvent : null);

  const formatDate = (dateString: string) => {
    return formatAustralianDate(new Date(dateString));
  };

  const calculateNights = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return daysDiff;
  };

  const getEventBadge = (status: string) => {
    switch (status) {
      case 'live_online':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">Live Online</Badge>;
      case 'locked_in':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">Locked In</Badge>;
      case 'eoi':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100">EOI Open</Badge>;
      default:
        return <Badge variant="secondary">Not Yet Open</Badge>;
    }
  };

  const formatPrice = (price: number, currency: string = 'AUD') => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: currency
    }).format(price);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <div className="px-6 py-16">
          <div className="max-w-4xl mx-auto text-center">
            Loading event details...
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!eventData) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <div className="px-6 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
            <p className="text-muted-foreground mb-8">The event you're looking for doesn't exist or has been removed.</p>
            <Link to="/events">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Events
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const itineraryData = (eventData as any)?.event_itineraries || (eventData as any)?.mockItinerary || [];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center mb-8">
            <Link to="/events" className="mr-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Events
              </Button>
            </Link>
          </div>

          {/* Event Header */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <CardTitle className="text-3xl">{eventData.title}</CardTitle>
                    {getEventBadge(eventData.status)}
                  </div>
                  
                  {/* Event metadata */}
                  <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-4">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{eventData.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{formatDate(eventData.start_date)}</span>
                    </div>
                    <div className="flex items-center">
                      <Moon className="w-4 h-4 mr-2" />
                      <span>{calculateNights(eventData.start_date, eventData.end_date)} nights</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      <span>Max {eventData.max_registrations} guests</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-2xl font-bold text-primary mb-4">
                    {formatPrice(eventData.price, eventData.currency)}
                  </div>
                </div>
              </div>
              
              <p className="text-muted-foreground text-lg leading-relaxed">
                {eventData.description}
              </p>
            </CardHeader>
          </Card>

          {/* Inclusions */}
          {(eventData as any)?.inclusions && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>What's Included</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {(eventData as any).inclusions.map((inclusion: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1">✓</span>
                      <span>{inclusion}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Itinerary */}
          {itineraryData.length > 0 && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Daily Itinerary</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  {itineraryData.map((day: any) => (
                    <AccordionItem key={day.id} value={`day-${day.day_number}`}>
                      <AccordionTrigger className="text-left">
                        <div>
                          <div className="font-semibold">Day {day.day_number}: {day.title}</div>
                          <div className="text-sm text-muted-foreground">
                            {formatDate(day.date)}
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="space-y-4 pt-4">
                          {day.description && (
                            <p className="text-muted-foreground">{day.description}</p>
                          )}
                          {day.itinerary_items && day.itinerary_items.length > 0 && (
                            <div className="space-y-3">
                              {day.itinerary_items.map((item: any) => (
                                <div key={item.id} className="border-l-2 border-primary/20 pl-4">
                                  <div className="flex items-center justify-between mb-1">
                                    <h4 className="font-medium">{item.title}</h4>
                                    {item.start_time && (
                                      <span className="text-sm text-muted-foreground">
                                        {item.start_time} - {item.end_time}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          )}

          {/* Booking Actions */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008] font-semibold px-8">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Book Now - {formatPrice(eventData.price, eventData.currency)}
                </Button>
                <Button size="lg" variant="outline" className="px-8">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Payment Plan Options
                </Button>
              </div>
              <p className="text-center text-sm text-muted-foreground mt-4">
                Secure booking • Full refund up to 30 days before event
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default EventDetails;