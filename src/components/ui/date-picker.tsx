import React, { forwardRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { enUS } from "date-fns/locale";

interface CustomDatePickerProps {
  selected?: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  className?: string;
  showYearDropdown?: boolean;
  minDate?: Date;
  maxDate?: Date;
  openToDate?: Date;
  id?: string;
}

const CustomDatePicker = forwardRef<HTMLInputElement, CustomDatePickerProps>(
  ({ selected, onChange, placeholder = "Select date", className, showYearDropdown = false, minDate, maxDate, openToDate, id, ...props }, ref) => {
    const CustomInput = forwardRef<HTMLInputElement, any>(({ value, onClick, onChange: inputOnChange, ...inputProps }, inputRef) => (
      <div className="relative w-full">
        <Input
          ref={inputRef}
          value={value}
          onClick={onClick}
          onChange={inputOnChange}
          placeholder={placeholder}
          className={cn(
            "w-full cursor-pointer pr-10",
            "dark:bg-input dark:border-border dark:text-foreground",
            "light:bg-background light:border-border light:text-foreground",
            className
          )}
          readOnly
          id={id}
          {...inputProps}
        />
        <Calendar 
          className={cn(
            "absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 pointer-events-none",
            "dark:text-white",
            "light:text-black"
          )} 
        />
      </div>
    ));

    return (
      <div className="date-picker-wrapper">
        <DatePicker
          selected={selected}
          onChange={onChange}
          customInput={<CustomInput />}
          showYearDropdown={showYearDropdown}
          yearDropdownItemNumber={100}
          scrollableYearDropdown={showYearDropdown}
          dateFormat="dd/MM/yyyy"
          minDate={minDate}
          maxDate={maxDate}
          openToDate={openToDate || selected || new Date()}
          popperClassName="date-picker-popper"
          calendarClassName="custom-calendar"
          locale={enUS}
          calendarStartDay={1}
          {...props}
        />
      </div>
    );
  }
);

CustomDatePicker.displayName = "CustomDatePicker";

export default CustomDatePicker;