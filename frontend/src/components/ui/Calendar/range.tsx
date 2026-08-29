import { Popover, PopoverContent, PopoverTrigger } from "../shadcn/popover";
import { Calendar } from "../shadcn/calendar";
import { fr } from "date-fns/locale";
import { DateRange } from "react-day-picker";

interface DateRangePickerProps {
	children: React.ReactNode;
	onChange: (value?: DateRange) => void;
	date: DateRange | undefined;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({ children, onChange, date }) => {
	return (
		<Popover>
			<PopoverTrigger asChild>{children}</PopoverTrigger>
			<PopoverContent className="w-auto p-0" align="start">
				<Calendar locale={fr} mode="range" selected={date} defaultMonth={date?.from} onSelect={onChange} numberOfMonths={2} initialFocus />
			</PopoverContent>
		</Popover>
	);
};
