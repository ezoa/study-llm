/**
 * Objet de localisation pour le module Property
 * Contient les coordonnées géographiques et informations de zone
 */
export class ZoneDto {
  placeId: string;
  name: string;
  subtitle: string;
  formattedAddress: string;
  latitude: number;
  longitude: number;
  city: string;
  subLocality: string;
  country: string;
  areas: string[];
  googleMapsUri: string;
  timeZone: string;
}
