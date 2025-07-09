import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface BirthdayPickerProps {
  value?: Date;
  onValueChange: (date: Date | undefined) => void;
  className?: string;
}

const BirthdayPicker = ({ value, onValueChange, className }: BirthdayPickerProps) => {
  const [selectedYear, setSelectedYear] = useState<string>(value?.getFullYear().toString() || "");
  const [selectedMonth, setSelectedMonth] = useState<string>(value ? (value.getMonth() + 1).toString() : "");
  const [tempDate, setTempDate] = useState<Date | undefined>(value);

  // Generate years from 1900 to current year (reversed for better UX)
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1899 }, (_, i) => currentYear - i);

  const months = [
    { value: "1", label: "January" },
    { value: "2", label: "February" },
    { value: "3", label: "March" },
    { value: "4", label: "April" },
    { value: "5", label: "May" },
    { value: "6", label: "June" },
    { value: "7", label: "July" },
    { value: "8", label: "August" },
    { value: "9", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" }
  ];

  const handleYearChange = (year: string) => {
    setSelectedYear(year);
    if (selectedMonth && tempDate) {
      const newDate = new Date(parseInt(year), parseInt(selectedMonth) - 1, tempDate.getDate());
      setTempDate(newDate);
    }
  };

  const handleMonthChange = (month: string) => {
    setSelectedMonth(month);
    if (selectedYear && tempDate) {
      const newDate = new Date(parseInt(selectedYear), parseInt(month) - 1, tempDate.getDate());
      setTempDate(newDate);
    }
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setTempDate(date);
      setSelectedYear(date.getFullYear().toString());
      setSelectedMonth((date.getMonth() + 1).toString());
      onValueChange(date);
    }
  };

  const getCalendarMonth = () => {
    if (selectedYear && selectedMonth) {
      return new Date(parseInt(selectedYear), parseInt(selectedMonth) - 1);
    }
    return value || new Date();
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-start text-left font-normal",
            !value && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {value ? format(value, "do MMMM, yyyy") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <div className="p-3 space-y-3">
          <div className="flex gap-2 justify-center">
            <Select value={selectedYear} onValueChange={handleYearChange}>
              <SelectTrigger className="w-28">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent className="max-h-60">
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedMonth} onValueChange={handleMonthChange}>
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Month" />
              </SelectTrigger>
              <SelectContent>
                {months.map((month) => (
                  <SelectItem key={month.value} value={month.value}>
                    {month.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Calendar
            mode="single"
            selected={value}
            onSelect={handleDateSelect}
            month={getCalendarMonth()}
            disabled={(date) =>
              date > new Date() || date < new Date("1900-01-01")
            }
            className="pointer-events-auto"
            classNames={{
              day_today: "text-[#12B974] border border-[#12B974]"
            }}
            weekStartsOn={1}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default BirthdayPicker;