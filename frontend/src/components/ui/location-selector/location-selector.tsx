"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { MapPin, Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/shadcn/input";
import { Card, CardContent } from "@/components/ui/shadcn/card";
import { LocalisationDto } from "@/types/property";
import { useZoneSearch } from "@/hooks/zone/useZoneSearch";
import { useDebounce } from "@/hooks/utils/useDebounce";
import { GoogleMap, LoadScript, Marker, useLoadScript } from "@react-google-maps/api";

interface LocationSelectorProps {
  value?: LocalisationDto;
  onChange: (location: LocalisationDto) => void;
  placeholder?: string;
}

export const LocationSelector = ({ value, onChange, placeholder = "Rechercher une adresse..." }: LocationSelectorProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState<LocalisationDto[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mapCenter, setMapCenter] = useState({ lat: 48.8566, lng: 2.3522 }); // Paris par défaut
  const [manualMarker, setManualMarker] = useState<{ lat: number; lng: number } | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  
  // Hook pour la recherche de zones
  const { searchZonesByQuery, getZoneDetails, getZoneByCoordinates, loading: zoneLoading, error: zoneError } = useZoneSearch();
  
  // Hook pour charger Google Maps
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  });
  
  // Refs pour l'interface
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Recherche d'adresses avec debounce
  const debouncedSearch = useDebounce(async (query: string) => {
    if (!query.trim()) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    if (query.trim().length < 3) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    setShowDropdown(true);
    
    try {
      const results = await searchZonesByQuery({
        query: query.trim(),
        limit: 10,
        country: 'fr'
      });
      setSuggestions(results);
    } catch (error) {
      console.error('Erreur lors de la recherche:', error);
      setSuggestions([]);
    }
  }, 300);

  // Mettre à jour le centre de la carte
  const updateMapCenter = useCallback((location: LocalisationDto) => {
    setMapCenter({ lat: location.latitude as number, lng: location.longitude as number   });
    // Effacer le marqueur manuel quand on sélectionne une suggestion
    setManualMarker(null);
  }, []);

  // Gérer le clic sur la carte pour ajouter un marqueur manuel
  const handleMapClick = useCallback(async (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      const position = {
        lat: event.latLng.lat(),
        lng: event.latLng.lng()
      };
      setManualMarker(position);
      
      // Créer une localisation basique temporaire
      const tempLocation: LocalisationDto = {
        placeId: `manual_${Date.now()}`,
        name: "Position sélectionnée",
        subtitle: "",
        formattedAddress: `${position.lat.toFixed(6)}, ${position.lng.toFixed(6)}`,
        latitude: position.lat,
        longitude: position.lng,
        city: "",
        subLocality: "",
        country: "",
        areas: [],
        googleMapsUri: "",
        timeZone: ""
      };
      
      // Mettre à jour immédiatement avec la position temporaire
      onChange(tempLocation);
      setSearchTerm(tempLocation.formattedAddress || "");
      
      // Afficher le loader
      setIsLoadingDetails(true);
      
      try {
        // Récupérer les détails de la zone par coordonnées
        const detailedLocation = await getZoneByCoordinates(position.lat, position.lng);
        
        if (detailedLocation) {
          // Mettre à jour avec les détails complets
          onChange(detailedLocation);
          setSearchTerm(detailedLocation.formattedAddress || "");
          
          // Mettre à jour le centre de la carte
          updateMapCenter(detailedLocation);
        } else {
          // En cas d'erreur, garder la position temporaire
          updateMapCenter(tempLocation);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des détails par coordonnées:', error);
        // En cas d'erreur, garder la position temporaire
        updateMapCenter(tempLocation);
      } finally {
        setIsLoadingDetails(false);
      }
    }
  }, [onChange, getZoneByCoordinates, updateMapCenter]);

  // Gérer la sélection d'une adresse
  const handleLocationSelect = useCallback(async (location: LocalisationDto) => {
    try {
      // Afficher le loader
      setIsLoadingDetails(true);
      setShowDropdown(false);
      setSearchTerm(location.formattedAddress || "");

      // Récupérer les détails complets de la zone
      const detailedLocation = await getZoneDetails(location.placeId);
      
      if (detailedLocation) {
        // Mettre à jour avec les détails complets
        onChange(detailedLocation);
        setSearchTerm(detailedLocation.formattedAddress || "");
        
        // Mettre à jour le centre de la carte et effacer le marqueur manuel
        updateMapCenter(detailedLocation);
      } else {
        // En cas d'erreur, utiliser les données de base
        onChange(location);
        updateMapCenter(location);
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des détails:', error);
      // En cas d'erreur, utiliser les données de base
      onChange(location);
      updateMapCenter(location);
    } finally {
      setIsLoadingDetails(false);
    }
  }, [onChange, updateMapCenter, getZoneDetails]);

  // Gérer les changements dans l'input
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    debouncedSearch(value);
  }, [debouncedSearch]);

  // Fermer le dropdown quand on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) &&
          inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Mettre à jour le centre de la carte si une valeur est fournie
  useEffect(() => {
    if (value) {
      updateMapCenter(value);
    }
  }, [value, updateMapCenter]);

  return (
    <div className="space-y-4">
      {/* Input de recherche */}
      <div className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={handleInputChange}
            placeholder={placeholder}
            className="pl-10 pr-4 h-12 text-base border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-lg transition-all duration-200 bg-white shadow-sm"
          />
            {zoneLoading && (
            <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 animate-spin text-gray-400" />
          )}
        </div>

        {/* Dropdown des suggestions */}
        {showDropdown && (suggestions.length > 0 || zoneLoading) && (
          <div
            ref={dropdownRef}
            className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
          >
            {zoneLoading ? (
              <div className="flex items-center justify-center p-4">
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                <span className="text-sm text-gray-600">Recherche en cours...</span>
              </div>
            ) : (
              suggestions.map((suggestion, index) => (
                <button
                  key={suggestion.placeId}
                  onClick={() => handleLocationSelect(suggestion)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 focus:bg-gray-50 focus:outline-none transition-colors"
                >
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 truncate">
                        {suggestion.name}
                      </div>
                      {suggestion.subtitle && (
                        <div 
                          className="text-sm text-gray-500 truncate"
                          dangerouslySetInnerHTML={{ __html: suggestion.subtitle }}
                        />
                      )}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Carte Google Maps */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-700">Localisation</h4>
        <div className="relative">
          {loadError && (
            <div className="w-full h-[450px] rounded-lg border border-gray-300 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <p className="text-red-600 font-medium">Erreur de chargement de la carte</p>
                <p className="text-sm text-gray-600 mt-1">Impossible de charger Google Maps</p>
              </div>
            </div>
          )}
          
          {!isLoaded && !loadError && (
            <div className="w-full h-[450px] rounded-lg border border-gray-300 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-2" />
                <p className="text-gray-600">Chargement de la carte...</p>
              </div>
            </div>
          )}
          
          {isLoaded && (
            <GoogleMap
              mapContainerClassName="w-full h-[450px] rounded-lg border border-gray-300 overflow-hidden"
              center={mapCenter}
              zoom={value ? 15 : 12}
              onClick={handleMapClick}
              options={{
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: false,
                styles: [
                  {
                    featureType: "poi",
                    elementType: "labels",
                    stylers: [{ visibility: "off" }]
                  }
                ]
              }}
            >
              {/* Marqueur pour la valeur sélectionnée (suggestion ou manuel) */}
              {value && (
                <Marker
                  position={{ lat: value.latitude as number, lng: value.longitude as number }}
                  title={value.name}
                  icon={value.placeId?.startsWith('manual_') ? {
                    url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                      <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <!-- Ombre portée -->
                        <ellipse cx="16" cy="38" rx="8" ry="2" fill="rgba(0,0,0,0.2)"/>
                        
                        <!-- Corps principal du marqueur -->
                        <path d="M16 2C10.477 2 6 6.477 6 12c0 8 10 20 10 20s10-12 10-20c0-5.523-4.477-10-10-10z" 
                              fill="url(#gradient)" 
                              stroke="#2563eb" 
                              stroke-width="1.5"/>
                        
                        <!-- Cercle central avec effet de profondeur -->
                        <circle cx="16" cy="14" r="4" fill="white" stroke="#2563eb" stroke-width="1"/>
                        <circle cx="16" cy="14" r="2" fill="#2563eb"/>
                        
                        <!-- Point central brillant -->
                        <circle cx="16" cy="14" r="0.8" fill="white"/>
                        
                        <!-- Gradient pour le corps du marqueur -->
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#1d4ed8;stop-opacity:1" />
                          </linearGradient>
                        </defs>
                      </svg>
                    `),
                    scaledSize: new google.maps.Size(32, 40),
                    anchor: new google.maps.Point(16, 40)
                  } : {
                    url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                      <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <!-- Ombre portée -->
                        <ellipse cx="16" cy="38" rx="8" ry="2" fill="rgba(0,0,0,0.15)"/>
                        
                        <!-- Corps principal du marqueur -->
                        <path d="M16 2C10.477 2 6 6.477 6 12c0 8 10 20 10 20s10-12 10-20c0-5.523-4.477-10-10-10z" 
                              fill="url(#gradient2)" 
                              stroke="#10b981" 
                              stroke-width="1.5"/>
                        
                        <!-- Cercle central avec effet de profondeur -->
                        <circle cx="16" cy="14" r="4" fill="white" stroke="#10b981" stroke-width="1"/>
                        <circle cx="16" cy="14" r="2" fill="#10b981"/>
                        
                        <!-- Point central brillant -->
                        <circle cx="16" cy="14" r="0.8" fill="white"/>
                        
                        <!-- Gradient pour le corps du marqueur -->
                        <defs>
                          <linearGradient id="gradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style="stop-color:#10b981;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#059669;stop-opacity:1" />
                          </linearGradient>
                        </defs>
                      </svg>
                    `),
                    scaledSize: new google.maps.Size(32, 40),
                    anchor: new google.maps.Point(16, 40)
                  }}
                />
              )}
            </GoogleMap>
          )}
          <div className="absolute top-2 left-2 bg-white px-2 py-1 rounded text-xs text-gray-600 shadow-sm">
            Cliquez sur la carte pour placer un marqueur
          </div>
        </div>
      </div>

      {/* Informations de la localisation sélectionnée */}
      {value && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="font-medium text-blue-900 mb-1">{value.name}</h4>
                <p className="text-sm text-blue-700">{value.formattedAddress}</p>
                {value.city && (
                  <p className="text-xs text-blue-600 mt-1">
                    {value.city}{value.country && `, ${value.country}`}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Modal de chargement des détails */}
      {isLoadingDetails && (
        <div className="fixed inset-0 bg-black/75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 shadow-xl max-w-sm w-full mx-4">
            <div className="flex items-center space-x-3">
              <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
              <div>
                <h3 className="font-medium text-gray-900">Récupération des détails</h3>
                <p className="text-sm text-gray-600">Chargement des informations complètes...</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
