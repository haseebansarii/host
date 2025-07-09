import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface LocationSuggestion {
  description: string;
  place_id?: string;
}

interface LocationAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const LocationAutocomplete = ({ value, onChange, placeholder, className }: LocationAutocompleteProps) => {
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Mock location data for demonstration - in production, you'd use Google Places API
  const mockCities = [
    "Adelaide, Australia",
    "Alice Springs, Australia", 
    "Brisbane, Australia",
    "Canberra, Australia",
    "Darwin, Australia",
    "Hobart, Australia",
    "Melbourne, Australia",
    "Perth, Australia",
    "Sydney, Australia",
    "London, United Kingdom",
    "New York, United States",
    "Paris, France",
    "Tokyo, Japan",
    "San Francisco, United States",
    "San Jose, United States",
    "San Diego, United States",
    "Los Angeles, United States",
    "Las Vegas, United States",
    "Chicago, United States",
    "Boston, United States"
  ];

  useEffect(() => {
    if (value.length > 2) {
      setIsLoading(true);
      // Simulate API delay
      const timer = setTimeout(() => {
        const filtered = mockCities
          .filter(city => city.toLowerCase().includes(value.toLowerCase()))
          .slice(0, 5)
          .map(city => ({ description: city }));
        setSuggestions(filtered);
        setShowSuggestions(true);
        setIsLoading(false);
      }, 300);

      return () => clearTimeout(timer);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [value]);

  const handleSuggestionClick = (suggestion: LocationSuggestion) => {
    onChange(suggestion.description);
    setShowSuggestions(false);
    setSuggestions([]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleInputBlur = () => {
    // Delay hiding suggestions to allow for click events
    setTimeout(() => {
      setShowSuggestions(false);
    }, 200);
  };

  return (
    <div className="relative">
      <Input
        value={value}
        onChange={handleInputChange}
        onBlur={handleInputBlur}
        onFocus={() => {
          if (suggestions.length > 0) {
            setShowSuggestions(true);
          }
        }}
        placeholder={placeholder}
        className={className}
      />
      
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-background border border-border rounded-md shadow-lg max-h-60 overflow-auto">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="px-3 py-2 cursor-pointer hover:bg-accent hover:text-accent-foreground text-sm"
              onMouseDown={(e) => e.preventDefault()} // Prevent input blur
              onClick={() => handleSuggestionClick(suggestion)}
            >
              {suggestion.description}
            </div>
          ))}
        </div>
      )}
      
      {isLoading && showSuggestions && (
        <div className="absolute z-50 w-full mt-1 bg-background border border-border rounded-md shadow-lg">
          <div className="px-3 py-2 text-sm text-muted-foreground">
            Loading suggestions...
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationAutocomplete;