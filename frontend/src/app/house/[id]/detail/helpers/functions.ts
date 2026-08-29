import { ReservationDto } from "@/types/reservation";


export const arrayOfintervalFromReservation = (array : ReservationDto[] | undefined) => {
    if (!array) {
        return [];
    }
    return array.map(reservation => {
    const {debut, fin} =  reservation
    return {debut, fin} 
 })
}