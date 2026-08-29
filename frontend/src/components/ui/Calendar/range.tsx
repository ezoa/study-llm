import { Popover, PopoverContent, PopoverTrigger } from "../shadcn/popover";
import { Calendar } from "../shadcn/calendar";
import { fr } from "date-fns/locale";
import { DateRange } from "react-day-picker";
import { isAfter, isBefore } from "date-fns";

type IntervalTaken = {
	debut: Date;
	fin: Date;
};
interface DateRangePickerProps {
	children: React.ReactNode;
	onChange: (value?: DateRange) => void;
	date: DateRange | undefined;
	disabledIntervals: IntervalTaken[];
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({ children, onChange, date, disabledIntervals }) => {
	const disabledMatcher = (date: Date) => disabledIntervals.some(({ debut, fin }) => isAfter(date, debut) && isBefore(date, fin));
	return (
		<Popover>
			<PopoverTrigger asChild>{children}</PopoverTrigger>
			<PopoverContent className="w-auto p-0" align="start">
				<Calendar disabled={disabledMatcher} locale={fr} mode="range" selected={date} defaultMonth={date?.from} onSelect={onChange} numberOfMonths={2} initialFocus />
			</PopoverContent>
		</Popover>
	);
};
