import { Expose, Type, Transform } from "class-transformer";

export class PropertyStatsDto {
    @Expose()
    nbComment?: number;
  
    @Expose()
    nbFavorite?: number;
  
    @Expose()
    nbReservation?: number;
  
    @Expose()
    nbCancelReservation?: number;

    @Expose()
    nbVisit?: number;
  
    @Expose()
    nbCancelVisit?: number;

    @Expose()
    nbProperties?: number;
  
  }
  