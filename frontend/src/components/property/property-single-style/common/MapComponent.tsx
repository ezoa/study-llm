import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { PropertyFormData } from "@/types/property";

interface MapComponentProps {
  property: PropertyFormData;
}

const MapComponent = ({ property }: MapComponentProps) => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Vérifier si la div du conteneur existe
    if (!mapContainerRef.current) return;

    // Coordonnées par défaut pour Abidjan si les coordonnées ne sont pas valides
    const DEFAULT_LAT = 5.34939;
    const DEFAULT_LON = -4.01705;

    // Nettoyer la carte existante si elle existe
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    try {
      // Récupérer et valider les coordonnées
      const lat = property.address?.lat
        ? parseFloat(property.address.lat)
        : DEFAULT_LAT;
      const lon = property.address?.lon
        ? parseFloat(property.address.lon)
        : DEFAULT_LON;

      // Créer la carte
      const map = L.map(mapContainerRef.current, {
        zoomControl: true,
        scrollWheelZoom: true,
      }).setView(
        [isNaN(lat) ? DEFAULT_LAT : lat, isNaN(lon) ? DEFAULT_LON : lon],
        15
      );

      // Ajouter le layer de tuiles avec gestion d'erreur
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      // Créer le contenu du popup avec gestion des valeurs nulles
      const popupContent = `
        <div class="property-popup">
          <div class="popup-image">
            ${
              property.images?.[0]
                ? `<img src="${property.images[0]}" alt="${
                    property.title || "Property"
                  }" onerror="this.src='/images/placeholder.jpg'"/>`
                : '<div class="no-image">Pas d\'image disponible</div>'
            }
            <div class="popup-price">
              ${
                property.listingType === "rent"
                  ? `${property.rentalPrice?.toLocaleString() || "0"} FCFA/mois`
                  : `${property.price?.toLocaleString() || "0"} FCFA`
              }
            </div>
          </div>
          <div class="popup-content">
            <h3 class="popup-title">${property.title || "Propriété"}</h3>
            <p class="popup-address">${
              property.addressDetail || "Adresse non disponible"
            }</p>
            <div class="popup-meta">
              <span><i class="flaticon-bed"></i> ${
                property.bedrooms || 0
              } ch</span>
              <span><i class="flaticon-shower"></i> ${
                property.bathrooms || 0
              } sdb</span>
              <span><i class="flaticon-expand"></i> ${
                property.squareFootage || 0
              } m²</span>
            </div>
            <div class="popup-type">
              ${property.listingType === "rent" ? "À Louer" : "À Vendre"}
            </div>
          </div>
        </div>
      `;

      // Créer le marqueur personnalisé
      const customIcon = L.divIcon({
        className: "custom-marker",
        html: `<div class="marker-pin"></div>`,
        iconSize: [30, 42],
        iconAnchor: [15, 42],
        popupAnchor: [0, -35],
      });

      // Ajouter le marqueur avec le popup
      const marker = L.marker([lat, lon], { icon: customIcon }).addTo(map);
      marker
        .bindPopup(popupContent, {
          maxWidth: 300,
          className: "custom-popup",
          closeButton: true,
        })
        .openPopup();

      // Sauvegarder la référence de la carte
      mapRef.current = map;
    } catch (error) {
      console.error("Erreur lors de l'initialisation de la carte:", error);
      // Créer une carte par défaut en cas d'erreur
      const map = L.map(mapContainerRef.current).setView(
        [DEFAULT_LAT, DEFAULT_LON],
        15
      );
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map);
      mapRef.current = map;
    }

    // Cleanup function
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [property]);

  return (
    <>
      <div ref={mapContainerRef} className="h-400" />

      <style jsx global>{`
        .custom-marker {
          background: none;
          border: none;
        }

        .marker-pin {
          width: 30px;
          height: 30px;
          border-radius: 50% 50% 50% 0;
          background: #eb6753;
          position: absolute;
          transform: rotate(-45deg);
          left: 50%;
          top: 50%;
          margin: -15px 0 0 -15px;
          animation: bounce 0.5s ease-in-out infinite alternate;
        }

        .marker-pin::after {
          content: "";
          width: 14px;
          height: 14px;
          margin: 8px 0 0 8px;
          background: #fff;
          position: absolute;
          border-radius: 50%;
        }

        .custom-popup .leaflet-popup-content-wrapper {
          padding: 0;
          overflow: hidden;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .custom-popup .leaflet-popup-content {
          margin: 0;
          width: 300px !important;
        }

        .property-popup {
          font-family: inherit;
        }

        .popup-image {
          position: relative;
          height: 160px;
          overflow: hidden;
          background: #f5f5f5;
        }

        .popup-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .no-image {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #666;
          font-size: 14px;
        }

        .popup-price {
          position: absolute;
          bottom: 10px;
          right: 10px;
          background: #eb6753;
          color: white;
          padding: 5px 10px;
          border-radius: 4px;
          font-size: 14px;
          font-weight: 600;
          z-index: 1;
        }

        .popup-content {
          padding: 15px;
          background: white;
        }

        .popup-title {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 5px;
          color: #333;
        }

        .popup-address {
          font-size: 13px;
          color: #666;
          margin: 0 0 10px;
        }

        .popup-meta {
          display: flex;
          gap: 15px;
          margin-bottom: 10px;
          font-size: 13px;
          color: #666;
        }

        .popup-meta span {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .popup-meta i {
          color: #eb6753;
          font-size: 16px;
        }

        .popup-type {
          font-size: 13px;
          color: #eb6753;
          font-weight: 600;
        }

        /* Ensure the map container is visible */
        .h-400 {
          height: 400px !important;
          min-height: 400px;
          width: 100% !important;
          z-index: 1;
        }

        /* Animation for marker */
        @keyframes bounce {
          from {
            transform: rotate(-45deg) translate(0);
          }
          to {
            transform: rotate(-45deg) translate(0, -5px);
          }
        }

        /* Ensure Leaflet controls are visible */
        .leaflet-control-container .leaflet-control {
          z-index: 1000;
        }

        .leaflet-fade-anim .leaflet-popup {
          transition: none;
        }
      `}</style>
    </>
  );
};

export default MapComponent;
