import { useState } from "react"
import { Popover, PopoverContent, PopoverTrigger } from "../shadcn/popover"
import { Calendar } from "../shadcn/calendar"
import { fr } from 'date-fns/locale'; 


interface DatePickerProps {
    children: React.ReactNode;
    onChange: (value? : Date) => void 
    date : Date | undefined
}


export const DatePicker : React.FC<DatePickerProps> =  ({children, onChange , date}) => {
    
    return (
      <Popover>
        <PopoverTrigger asChild>
        {children}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar 
          locale={fr}
            mode="single"
            selected={date}
            onSelect={onChange}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    )
  }