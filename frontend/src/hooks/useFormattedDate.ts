import { format, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';

export const useFormattedDate = () => {
  const formatDate = (date: string | Date, formatStr: string = 'dd MMM yyyy') => {
    return format(new Date(date), formatStr, { locale: fr });
  };

  const getDuration = (startDate: string | Date, endDate: string | Date) => {
    return differenceInDays(new Date(endDate), new Date(startDate));
  };

  return { formatDate, getDuration };
};