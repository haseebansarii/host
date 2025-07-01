
import { addDays, format } from "date-fns";
import { ItineraryDay, Activity, Photo } from "@/types/eventForm";

export const formatAustralianDate = (date: Date) => {
  const day = date.getDate();
  const suffix = day === 1 || day === 21 || day === 31 ? 'st' : 
                 day === 2 || day === 22 ? 'nd' : 
                 day === 3 || day === 23 ? 'rd' : 'th';
  return format(date, `d'${suffix}' MMMM, yyyy`);
};

export const createNewDay = (itinerary: ItineraryDay[], startDate: Date | null): ItineraryDay => {
  return {
    id: Date.now(),
    dayNumber: itinerary.length + 1,
    title: "",
    date: startDate ? addDays(startDate, itinerary.length) : new Date(),
    activities: [],
    photos: [],
    isSaved: false
  };
};

export const createNewActivity = (): Activity => {
  return {
    id: Date.now(),
    title: "",
    description: ""
  };
};

export const createNewPhoto = (file: File, index: number = 0): Photo => {
  return {
    id: Date.now() + index,
    url: URL.createObjectURL(file),
    preview: URL.createObjectURL(file),
    name: file.name,
    file: file
  };
};

export const renumberItinerary = (itinerary: ItineraryDay[]): ItineraryDay[] => {
  return itinerary.map((day, index) => ({
    ...day,
    dayNumber: index + 1
  }));
};
