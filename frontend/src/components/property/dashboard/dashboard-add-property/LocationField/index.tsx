"use client";

import { usePropertyForm } from "@/context/PropertyFormContext";
import { useApi } from "@/lib/api-client";
import { motion } from "framer-motion";
import dynamic from 'next/dynamic';
import { useCallback, useState } from "react";

const Map = dynamic(() => import('./Map'), {
  ssr: false,
  loading: () => <div className="loading-placeholder">Chargement de la carte...</div>
});

interface SimpleLocation {
  latitude: number;
  longitude: number;
}

interface LocationFromAPI {
  latitude: {
    type: string;
    coordinates: number[];
    longitude: number;
  };
  longitude: number;
}

const LocationField = () => {
  const api = useApi();
  const { state, dispatch } = usePropertyForm();

  const [formData, setFormData] = useState<{
    addressDetail: string;
    address: any;
    location: SimpleLocation;
  }>({
    addressDetail: state.addressDetail || "",
    address: state.address || {},
    location: {
      latitude: state.location?.latitude?.latitude?.coordinates?.[0] || 5.34939,
      longitude: state.location?.longitude || -4.01705,
    },
  });

  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const updateLocation = useCallback(
    (lat: number, lng: number) => {
      const simpleLocation: SimpleLocation = {
        latitude: lat,
        longitude: lng,
      };

      setFormData((prev) => ({
        ...prev,
        location: simpleLocation,
      }));

      dispatch({
        type: "UPDATE_FIELD",
        field: "location",
        value: simpleLocation,
      });
    },
    [dispatch]
  );

  const getLocationDetails = useCallback(async (lat: number, lng: number) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&countrycodes=ci`
      );
      return await response.json();
    } catch (error) {
      console.error("Error fetching location details:", error);
      return null;
    }
  }, []);

  const handleAddressChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target;
      setFormData((prev) => ({ ...prev, addressDetail: value }));
  
      if (!value.trim()) {
        setSuggestions([]);
        return;
      }
  
      setIsLoading(true);
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${value}&format=json&polygon=1&addressdetails=1&countrycodes=ci`
        );
        const data = await response.json();
        setSuggestions(data);
      } catch (error) {
        console.error("Error fetching address suggestions:", error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const handleSuggestionSelect = useCallback(
    async (suggestion: any) => {
      const { lat, lon } = suggestion;
      const parsedLat = parseFloat(lat);
      const parsedLon = parseFloat(lon);

      try {
        setIsLoading(true);
        const locationData = await getLocationDetails(parsedLat, parsedLon);

        setFormData((prev) => ({
          ...prev,
          addressDetail: locationData.display_name,
          address: locationData.address,
          location: {
            latitude: parsedLat,
            longitude: parsedLon,
          },
        }));

        // Update global state
        dispatch({
          type: "UPDATE_FIELD",
          field: "addressDetail",
          value: locationData.display_name,
        });
        dispatch({
          type: "UPDATE_FIELD",
          field: "address",
          value: locationData,
        });
        dispatch({
          type: "UPDATE_FIELD",
          field: "location",
          value: {
            latitude: parsedLat,
            longitude: parsedLon,
          },
        });

        setSuggestions([]);
      } catch (error) {
        console.error("Error processing location selection:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [dispatch, getLocationDetails]
  );

  return (
    <form className="form-style1">
      <div className="row">
        <div className="col-sm-12">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Adresse complète
            </label>
            <div className="position-relative">
              <div className="input-group">
                <input
                  type="text"
                  name="addressDetail"
                  className="form-control rounded-pill pr-5"
                  placeholder="Entrez l'adresse complète"
                  value={formData.addressDetail}
                  onChange={handleAddressChange}
                  required
                />
                {isLoading && (
                  <div className="input-group-append">
                    <span className="input-group-text bg-transparent border-0">
                      <div
                        className="spinner-border spinner-border-sm"
                        role="status"
                      >
                        <span className="sr-only">Chargement...</span>
                      </div>
                    </span>
                  </div>
                )}
              </div>
              {suggestions.length > 0 && (
                <motion.div
                  className="autocomplete-suggestions"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {suggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="suggestion-item"
                      onClick={() => handleSuggestionSelect(suggestion)}
                    >
                      {suggestion.display_name}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>

        <div className="col-sm-12">
          <div className="mb20 mt30">
            <label className="heading-color ff-heading fw600 mb10">
              Placer le marqueur sur la carte
            </label>
            <Map 
              location={formData.location}
              onLocationChange={updateLocation}
            />
          </div>
        </div>

        <div className="col-sm-6">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Latitude
            </label>
            <input
              type="text"
              className="form-control"
              value={formData.location.latitude}
              readOnly
            />
          </div>
        </div>

        <div className="col-sm-6">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Longitude
            </label>
            <input
              type="text"
              className="form-control"
              value={formData.location.longitude}
              readOnly
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        .autocomplete-suggestions {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          z-index: 1000;
          max-height: 200px;
          overflow-y: auto;
          background: white;
          border: 1px solid #ddd;
          border-radius: 4px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          margin-top: 4px;
        }

        .suggestion-item {
          padding: 8px 12px;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .suggestion-item:hover {
          background-color: #f5f5f5;
        }

        .loading-placeholder {
          height: 400px;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f5f5f5;
          border-radius: 4px;
        }
      `}</style>
    </form>
  );
};

export default LocationField;