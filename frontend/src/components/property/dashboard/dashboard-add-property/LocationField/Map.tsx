"use client";

import L, { LeafletMouseEvent } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useCallback } from "react";

interface MapProps {
  location: {
    latitude: number;
    longitude: number;
  };
  onLocationChange: (lat: number, lng: number) => void;
  onLocationSelect?: (suggestion: any) => void;
}

interface BoundingBox {
  minLat: number;
  maxLat: number;
  minLon: number;
  maxLon: number;
}

const Map = ({ location, onLocationChange }: MapProps) => {
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const selectedMarkerRef = useRef<L.Marker | null>(null);
  const boundingBoxRef = useRef<L.Rectangle | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const isInitializedRef = useRef(false);

  const initializeMap = useCallback(() => {
    if (!mapContainerRef.current || mapRef.current || isInitializedRef.current) return;

    const map = L.map(mapContainerRef.current).setView(
      [location.latitude, location.longitude],
      13
    );

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    const marker = L.marker([location.latitude, location.longitude], {
      draggable: true,
    }).addTo(map);

    marker.on("dragend", () => {
      const position = marker.getLatLng();
      onLocationChange(position.lat, position.lng);
    });

    map.on("click", (event: LeafletMouseEvent) => {
      const { lat, lng } = event.latlng;
      onLocationChange(lat, lng);
      if (markerRef.current) {
        markerRef.current.setLatLng([lat, lng]);
      }
    });

    mapRef.current = map;
    markerRef.current = marker;
    isInitializedRef.current = true;

    return () => {
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
      selectedMarkerRef.current = null;
      boundingBoxRef.current = null;
      isInitializedRef.current = false;
    };
  }, [location.latitude, location.longitude, onLocationChange]);

  useEffect(() => {
    initializeMap();
  }, [initializeMap]);

  // Update marker position when location changes
  useEffect(() => {
    if (markerRef.current && location) {
      markerRef.current.setLatLng([location.latitude, location.longitude]);
    }
    if (mapRef.current && location) {
      mapRef.current.setView([location.latitude, location.longitude]);
    }
  }, [location]);

  const traceBoundingBox = useCallback((boundingBox: BoundingBox) => {
    if (!mapRef.current) return;

    const bounds = L.latLngBounds(
      L.latLng(boundingBox.minLat, boundingBox.minLon),
      L.latLng(boundingBox.maxLat, boundingBox.maxLon)
    );

    if (boundingBoxRef.current) {
      boundingBoxRef.current.remove();
    }

    const newArea = L.rectangle(bounds, {
      color: "#ff7800",
      weight: 1,
      fillColor: "#ffff00",
      fillOpacity: 0.1,
    });

    newArea.addTo(mapRef.current);
    boundingBoxRef.current = newArea;
    mapRef.current.fitBounds(bounds);
  }, []);

  return <div ref={mapContainerRef} style={{ height: "400px", width: "100%" }} />;
};

export default Map;