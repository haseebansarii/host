
export interface EventFormData {
  title: string;
  startDate: Date | null;
  endDate: Date | null;
  maxRegistrations: string;
  description?: string;
  location?: string;
  price?: string;
  currency?: string;
  customFields?: Record<string, any>;
}

export interface Activity {
  id: number;
  title: string;
  description: string;
  startTime?: string;
  endTime?: string;
  imageUrl?: string;
  imageFile?: File;
}

export interface Photo {
  id: number;
  url: string;
  preview: string;
  name: string;
  file?: File;
}

export interface ItineraryDay {
  id: number;
  dayNumber: number;
  title: string;
  date: Date;
  activities: Activity[];
  photos: Photo[];
  isSaved?: boolean;
}
