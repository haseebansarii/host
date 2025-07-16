import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Camera } from "lucide-react";

interface ItineraryDay {
  id: number;
  dayNumber: number;
  date: string;
  title: string;
  description?: string;
  activities: Activity[];
  photos?: Photo[];
}

interface Activity {
  id: number;
  title: string;
  description?: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  type: string;
}

interface Photo {
  id: number;
  url: string;
  name: string;
}

interface EventItineraryDisplayProps {
  itinerary: ItineraryDay[];
  eventTitle: string;
}

const EventItineraryDisplay = ({ itinerary, eventTitle }: EventItineraryDisplayProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                   day === 2 || day === 22 ? 'nd' : 
                   day === 3 || day === 23 ? 'rd' : 'th';
    return date.toLocaleDateString('en-AU', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).replace(/(\d+)/, `$1${suffix}`);
  };

  const formatTime = (timeString: string) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  const getActivityTypeColor = (type: string) => {
    switch (type) {
      case 'investigation':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100';
      case 'meal':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100';
      case 'travel':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100';
      case 'accommodation':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100';
      case 'free_time':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100';
    }
  };

  if (!itinerary || itinerary.length === 0) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="p-8 text-center">
          <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-medium mb-2">Itinerary Coming Soon</h3>
          <p className="text-muted-foreground">
            The detailed itinerary for {eventTitle} will be available closer to the event date.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Event Itinerary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" className="w-full">
            {itinerary.map((day) => (
              <AccordionItem key={day.id} value={`day-${day.id}`} className="border-border">
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="text-left">
                      <div className="font-semibold text-lg">
                        Day {day.dayNumber}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {formatDate(day.date)}
                      </div>
                      {day.title && (
                        <div className="text-sm font-medium text-foreground mt-1">
                          {day.title}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      {day.activities.length > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          {day.activities.length} activities
                        </Badge>
                      )}
                      {day.photos && day.photos.length > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          <Camera className="w-3 h-3 mr-1" />
                          {day.photos.length}
                        </Badge>
                      )}
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-4">
                  <div className="space-y-4">
                    {day.description && (
                      <p className="text-muted-foreground text-sm">
                        {day.description}
                      </p>
                    )}
                    
                    {/* Activities */}
                    {day.activities.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm">Activities</h4>
                        {day.activities.map((activity, index) => (
                          <div
                            key={activity.id}
                            className="bg-muted/20 rounded-lg p-3 border-l-4 border-primary/20"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <h5 className="font-medium text-sm">{activity.title}</h5>
                                  <Badge 
                                    variant="secondary" 
                                    className={`text-xs ${getActivityTypeColor(activity.type)}`}
                                  >
                                    {activity.type.replace('_', ' ')}
                                  </Badge>
                                </div>
                                {activity.description && (
                                  <p className="text-xs text-muted-foreground mb-2">
                                    {activity.description}
                                  </p>
                                )}
                                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                                  {activity.startTime && (
                                    <div className="flex items-center">
                                      <Clock className="w-3 h-3 mr-1" />
                                      <span>
                                        {formatTime(activity.startTime)}
                                        {activity.endTime && ` - ${formatTime(activity.endTime)}`}
                                      </span>
                                    </div>
                                  )}
                                  {activity.location && (
                                    <div className="flex items-center">
                                      <MapPin className="w-3 h-3 mr-1" />
                                      <span>{activity.location}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Photos */}
                    {day.photos && day.photos.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm">Photos</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                          {day.photos.map((photo) => (
                            <div key={photo.id} className="relative group">
                              <img
                                src={photo.url}
                                alt={photo.name}
                                className="w-full aspect-square object-cover rounded-lg border border-border hover:opacity-80 transition-opacity cursor-pointer"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
};

export default EventItineraryDisplay;