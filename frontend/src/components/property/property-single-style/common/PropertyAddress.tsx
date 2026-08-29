"use client";

import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { PropertyFormData } from "@/types/property";
import { formatImageUrl } from "@/utils/imageUtils";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Sheet } from "react-modal-sheet";

interface PropertyAddressProps {
  property: PropertyFormData;
}

const PropertyAddress = ({ property }: PropertyAddressProps) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [isMapOpen, setMapOpen] = useState(false);
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current || !isMapOpen) return;

    const lat = parseFloat(property?.address?.lat);
    const lon = parseFloat(property?.address?.lon);

    if (isNaN(lat) || isNaN(lon)) {
      console.error("Coordonnées invalides");
      return;
    }

    const map = L.map(mapContainerRef.current).setView([lat, lon], 15);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    // Créer le contenu HTML du popup adapté selon le type de bien
    const popupContent = property.propertyType.title === "Terrain" ? `
      <div class="property-popup">
        <div class="popup-image">
          <img src="${formatImageUrl(property?.images[0])}" alt="${property.title}"/>
          <div class="popup-price">
            ${property.listingType === "rent"
              ? `${property.rentalPrice?.toLocaleString() || 0} FCFA/mois`
              : `${property.price?.toLocaleString() || 0} FCFA`}
          </div>
        </div>
        <div class="popup-content">
          <h3 class="popup-title">${property.title}</h3>
          <div class="popup-meta">
            <span><i class="flaticon-expand"></i> ${property.squareFootage || 0} m²</span>
          </div>
          <div class="popup-type">
            ${property.listingType === "rent" ? "À Louer" : "À Vendre"}
          </div>
        </div>
      </div>
    ` : `
      <div class="property-popup">
        <div class="popup-image">
          <img src="${formatImageUrl(property?.images[0])}" alt="${property.title}"/>
          <div class="popup-price">
            ${property.listingType === "rent"
              ? `${property.rentalPrice?.toLocaleString() || 0} FCFA/mois`
              : `${property.price?.toLocaleString() || 0} FCFA`}
          </div>
        </div>
        <div class="popup-content">
          <h3 class="popup-title">${property.title}</h3>
          <div class="popup-meta">
            <span><i class="flaticon-bed"></i> ${property.bedrooms || 0} ch</span>
            <span><i class="flaticon-shower"></i> ${property.bathrooms || 0} sdb</span>
            <span><i class="flaticon-expand"></i> ${property.squareFootage || 0} m²</span>
          </div>
          <div class="popup-type">
            ${property.listingType === "rent" ? "À Louer" : "À Vendre"}
          </div>
        </div>
      </div>
    `;

    // Définir l'icône personnalisée
    const customIcon = L.divIcon({
      className: "marker-custom",
      html: `
        <div style="
          width: 30px;
          height: 30px;
          border-radius: 50% 50% 50% 0;
          background: #eb6753;
          position: absolute;
          transform: rotate(-45deg);
          left: 50%;
          top: 50%;
          margin: -15px 0 0 -15px;
        ">
          <div style="
            width: 14px;
            height: 14px;
            margin: 8px 0 0 8px;
            background: white;
            position: absolute;
            border-radius: 50%;
          "></div>
        </div>
      `,
      iconSize: [30, 42],
      iconAnchor: [15, 42],
      popupAnchor: [0, -35],
    });

    const marker = L.marker([lat, lon], { icon: customIcon }).addTo(map);

    marker
      .bindPopup(popupContent, {
        maxWidth: 300,
        className: "custom-popup",
      })
      .openPopup();

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [property, isMapOpen]);

  const addressItems = [
    {
      icon: "flaticon-location",
      label: "Ville",
      value: property?.address?.address?.city || "Non spécifié",
      color: "#eb6753",
    },
    {
      icon: "flaticon-home-1",
      label: "Quartier",
      value: property?.address?.address?.suburb || "Non spécifié",
    },
    {
      icon: "flaticon-pin",
      label: "Région",
      value: property?.address?.address?.state || "Non spécifié",
    },
    {
      icon: "flaticon-flag",
      label: "Pays",
      value: property?.address?.address?.country || "Non spécifié",
      color: "#eb6753",
    },
    {
      icon: "flaticon-maps",
      label: "Adresse complète",
      value: property?.addressDetail,
      color: "#eb6753",
      fullWidth: true,
    },
  ];

  const renderAddressItem = (item: any, index: number) => (
    <div className="overview-element d-flex align-items-center">
      <span
        className={`icon ${item.icon}`}
        style={{
          color: item.color || "#333",
          opacity: item.value.includes("Non spécifié") ? 0.5 : 1,
        }}
      />
      <div className="ml15">
        <h6 className="mb-0 text-dark">{item.label}</h6>
        <p
          className={`text mb-0 fz15 ${
            item.value.includes("Non spécifié") ? "text-muted" : ""
          }`}
        >
          {item.value}
        </p>
      </div>
    </div>
  );

  return (
    <>
      {isMobile ? (
        <>
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="title fz17 mb-0">Adresse</h4>
              <button 
                className="btn-link text-thm"
                onClick={() => setOpen(true)}
              >
                Voir plus
              </button>
            </div>
            <Swiper
              spaceBetween={15}
              slidesPerView={1.2}
              centeredSlides={false}
              className="overview-swiper"
            >
              {addressItems.slice(0, 3).map((item, index) => (
                <SwiperSlide key={index}>
                  {renderAddressItem(item, index)}
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="mt-3">
              <button 
                className="btn btn-thm w-100"
                onClick={() => setMapOpen(true)}
              >
                Voir la localisation
              </button>
            </div>
          </div>

          <Sheet isOpen={isOpen} onClose={() => setOpen(false)}>
            <Sheet.Container>
              <Sheet.Header>
                <div className="text-center py-3">
                  <h4 className="mb-0">Adresse</h4>
                </div>
              </Sheet.Header>
              <Sheet.Content>
                <div className="p-4">
                  <div className="row g-3">
                    {addressItems.map((item, index) => (
                      <div key={index} className="col-12">
                        {renderAddressItem(item, index)}
                      </div>
                    ))}
                  </div>
                </div>
              </Sheet.Content>
            </Sheet.Container>
            <Sheet.Backdrop onTap={() => setOpen(false)} />
          </Sheet>

          <Sheet isOpen={isMapOpen} onClose={() => setMapOpen(false)}>
            <Sheet.Container>
              <Sheet.Header>
                <div className="text-center py-3">
                  <h4 className="mb-0">Localisation</h4>
                </div>
              </Sheet.Header>
              <Sheet.Content>
                <div className="p-0">
                  <div className="px15 py10 border-bottom">
                    <h6 className="mb-0 text-dark d-flex align-items-center">
                      <span className="flaticon-maps mr10" style={{ color: "#eb6753" }} />
                      Localisation sur la carte
                    </h6>
                    <p className="text mb-0 fz15 mt5">
                      {property.propertyType.title === "Terrain" 
                        ? "Visualisez l'emplacement exact du terrain"
                        : "Visualisez l'emplacement exact de la propriété"
                      }
                    </p>
                  </div>
                  <div ref={mapContainerRef} className="h-400" />
                </div>
              </Sheet.Content>
            </Sheet.Container>
            <Sheet.Backdrop onTap={() => setMapOpen(false)} />
          </Sheet>
        </>
      ) : (
        <div className="row">
          {addressItems.map((item, index) => (
            <div
              key={index}
              className={item.fullWidth ? "col-12 mb25" : "col-sm-6 col-lg-4 mb25"}
            >
              {renderAddressItem(item, index)}
            </div>
          ))}
          <div className="col-12">
            <div className="overview-element h-100 p-0">
              <div className="px15 py10 border-bottom">
                <h6 className="mb-0 text-dark d-flex align-items-center">
                  <span className="flaticon-maps mr10" style={{ color: "#eb6753" }} />
                  Localisation sur la carte
                </h6>
                <p className="text mb-0 fz15 mt5">
                  {property.propertyType.title === "Terrain" 
                    ? "Visualisez l'emplacement exact du terrain"
                    : "Visualisez l'emplacement exact de la propriété"
                  }
                </p>
              </div>
              <div ref={mapContainerRef} className="h-400" />
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .overview-element {
          padding: 15px;
          border-radius: 8px;
          transition: all 0.3s ease;
          border: 1px solid #eee;
          background-color: white;
        }

        .overview-element:hover {
          transform: translateY(-2px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          border-color: #eb6753;
        }

        .icon {
          font-size: 24px;
          min-width: 40px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .text-muted {
          opacity: 0.6;
        }

        .h-400 {
          height: 400px;
        }

        /* Styles pour le popup */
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

        .popup-image {
          position: relative;
          height: 160px;
          overflow: hidden;
        }

        .popup-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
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
        }

        .popup-content {
          padding: 15px;
        }

        .popup-title {
          font-size: 16px;
          font-weight: 600;
          margin: 0 0 10px;
          color: #333;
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

        /* Autres styles */
        .mt20 {
          margin-top: 20px;
        }
        .mt5 {
          margin-top: 5px;
        }
        .mr10 {
          margin-right: 10px;
        }
        .px15 {
          padding-left: 15px;
          padding-right: 15px;
        }
        .py10 {
          padding-top: 10px;
          padding-bottom: 10px;
        }
        .border-bottom {
          border-bottom: 1px solid #eee;
        }

        .btn-link {
          border: none;
          background: none;
          padding: 0;
          text-decoration: none;
        }

        .text-thm {
          color: #eb6753;
        }

        .btn-thm {
          background-color: #eb6753;
          border: none;
          color: white;
          padding: 10px 20px;
          border-radius: 8px;
          font-weight: 600;
        }

        .btn-thm:hover {
          background-color: #e85642;
        }

        @media (max-width: 768px) {
          .mb25 {
            margin-bottom: 15px !important;
          }
          .overview-element {
            padding: 10px;
          }
        }

        /* Leaflet container */
        .leaflet-container {
          z-index: 1;
          font-family: inherit;
        }
      `}</style>
    </>
  );
};

export default PropertyAddress;
