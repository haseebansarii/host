import React, { useState, useRef, useEffect } from "react";
import { Calendar, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CustomDarkDatePickerProps {
  selected?: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  className?: string;
  variant?: 'birthday' | 'event';
  minDate?: Date;
  maxDate?: Date;
  openToDate?: Date;
  id?: string;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const CustomDarkDatePicker: React.FC<CustomDarkDatePickerProps> = ({
  selected,
  onChange,
  placeholder = "Select date",
  className,
  variant = 'event',
  minDate,
  maxDate,
  openToDate,
  id
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(() => {
    if (selected) return new Date(selected);
    if (openToDate) return new Date(openToDate);
    return new Date();
  });

  // Update currentDate when openToDate changes (for event start/end date sync)
  useEffect(() => {
    if (openToDate && !selected) {
      setCurrentDate(new Date(openToDate));
    }
  }, [openToDate, selected]);

  const formatDisplayDate = (date: Date | null) => {
    if (!date) return "";
    
    // Get ordinal suffix for day
    const getOrdinalSuffix = (day: number) => {
      if (day > 3 && day < 21) return 'th';
      switch (day % 10) {
        case 1: return 'st';
        case 2: return 'nd';
        case 3: return 'rd';
        default: return 'th';
      }
    };
    
    const day = date.getDate();
    const month = date.toLocaleDateString('en-AU', { month: 'long' });
    const year = date.getFullYear();
    
    return `${day}${getOrdinalSuffix(day)} ${month}, ${year}`;
  };

  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      
      const isCurrentMonth = date.getMonth() === month;
      const isSelected = selected && 
        date.getDate() === selected.getDate() &&
        date.getMonth() === selected.getMonth() &&
        date.getFullYear() === selected.getFullYear();
      const isToday = date.getTime() === today.getTime();
      const isDisabled = (minDate && date < minDate) || (maxDate && date > maxDate);
      
      days.push({
        date: new Date(date),
        day: date.getDate(),
        isCurrentMonth,
        isSelected,
        isToday,
        isDisabled
      });
    }
    
    return days;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const handleDateSelect = (date: Date) => {
    if (minDate && date < minDate) return;
    if (maxDate && date > maxDate) return;
    
    onChange(date);
    setIsOpen(false);
  };

  const handleMonthChange = (monthIndex: string) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(parseInt(monthIndex));
    setCurrentDate(newDate);
  };

  const handleYearChange = (year: string) => {
    const newDate = new Date(currentDate);
    newDate.setFullYear(parseInt(year));
    setCurrentDate(newDate);
  };

  // Generate year options (100+ years for birthday, reasonable range for events)
  const getYearOptions = () => {
    const currentYear = new Date().getFullYear();
    const startYear = variant === 'birthday' ? currentYear - 100 : currentYear - 5;
    const endYear = currentYear + 10;
    const years = [];
    
    for (let year = endYear; year >= startYear; year--) {
      years.push(year);
    }
    
    return years;
  };

  const calendarDays = generateCalendarDays();

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <div className="relative w-full">
          <Input
            id={id}
            value={formatDisplayDate(selected)}
            placeholder={placeholder}
            readOnly
            className={cn(
              "w-full cursor-pointer pr-10 bg-background border-border text-foreground",
              className
            )}
          />
          <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        </div>
      </PopoverTrigger>
      
      <PopoverContent 
        className="w-auto p-0 bg-black border-gray-700" 
        align="start"
        sideOffset={4}
      >
        <div className="p-4 font-['Montserrat'] text-white">
          {/* Header with month/year navigation */}
          <div className="flex items-center justify-between mb-4">
            {variant === 'birthday' ? (
              // Birthday variant: Month and Year dropdowns
              <div className="flex items-center gap-2">
                <Select value={currentDate.getMonth().toString()} onValueChange={handleMonthChange}>
                  <SelectTrigger className="w-32 bg-black border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-black border-gray-600">
                    {MONTHS.map((month, index) => (
                      <SelectItem 
                        key={index} 
                        value={index.toString()}
                        className="text-white hover:bg-black focus:bg-black"
                      >
                        {month}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Select value={currentDate.getFullYear().toString()} onValueChange={handleYearChange}>
                  <SelectTrigger className="w-20 bg-black border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-black border-gray-600 max-h-48">
                    {getYearOptions().map((year) => (
                      <SelectItem 
                        key={year} 
                        value={year.toString()}
                        className="text-white hover:bg-black focus:bg-black"
                      >
                        {year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ) : (
              // Event variant: Left/right arrows with centered month/year
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigateMonth('prev')}
                  className="p-1 h-8 w-8 text-white hover:bg-black"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                
                <div className="text-center font-medium">
                  {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigateMonth('next')}
                  className="p-1 h-8 w-8 text-white hover:bg-black"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>

          {/* Day names header */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {DAYS.map((day) => (
              <div key={day} className="text-center text-xs text-gray-400 font-medium p-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((calendarDay, index) => (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                onClick={() => handleDateSelect(calendarDay.date)}
                disabled={calendarDay.isDisabled}
                className={cn(
                  "h-8 w-8 p-0 text-sm font-normal",
                  "hover:bg-black text-white",
                  !calendarDay.isCurrentMonth && "text-gray-500",
                  calendarDay.isSelected && "bg-[#403514] text-[#E7B008] hover:bg-[#403514]",
                  calendarDay.isToday && !calendarDay.isSelected && "text-green-400 border border-green-400",
                  calendarDay.isDisabled && "text-gray-600 cursor-not-allowed hover:bg-transparent"
                )}
              >
                {calendarDay.day}
              </Button>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default CustomDarkDatePicker;