"use client";

import { useApi } from "@/lib/api-client";
import { Location, PropertyFormData } from "@/types/property";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.min.css";

interface RegionWithCount extends Location {
  propertyCount: number;
}

const PropertiesByCities = () => {
  const api = useApi();
  const [regions, setRegions] = useState<RegionWithCount[]>([]);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const fetchRegionsAndCounts = async () => {
  //     try {
  //       // Récupérer les locations
  //       const locations = await api.get<Location[]>("/location");
  //       // Filtrer pour n'avoir que les régions
  //       const regionLocations = locations.filter((loc) => loc.type.code === 2);

  //       // Récupérer toutes les propriétés avec le bon typage
  //       const properties = await api.get<PropertyFormData[]>("/properties");

  //       // Calculer le nombre de propriétés par région avec le bon typage
  //       const regionsWithCounts = regionLocations.map((region) => ({
  //         ...region,
  //         propertyCount: (properties as PropertyFormData[]).filter(
  //           (prop) => prop.city?.id === region.id
  //         ).length,
  //       }));

  //       setRegions(regionsWithCounts);
  //     } catch (error) {
  //       console.error("Error fetching regions:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchRegionsAndCounts();
  // }, [api]);

  // if (loading) {
  //   return (
  //     <div className="text-center py-5">
  //       <div className="spinner-border text-primary" role="status">
  //         <span className="visually-hidden">Chargement...</span>
  //       </div>
  //     </div>
  //   );
  // }

  // Si pas de régions, afficher un message élégant
  if (regions.length === 0) {
    return (
      <div className="text-center py-5">
        <div className="empty-regions mb-4">
          {/* <svg width="100" height="100" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
              stroke="#eb6753"
              strokeWidth="2"
              className="location-animation"
            />
            <circle
              cx="12"
              cy="9"
              r="2.5"
              stroke="#eb6753"
              strokeWidth="2"
              className="location-dot"
            />
          </svg> */}
        </div>
        <h3 className="mb-3">Aucune région disponible</h3>
        <p className="text-muted">Les régions seront bientôt ajoutées</p>

        {/* <style jsx>{`
          .location-animation {
            stroke-dasharray: 100;
            stroke-dashoffset: 100;
            animation: drawLocation 2s ease forwards;
          }

          .location-dot {
            opacity: 0;
            animation: fadeIn 0.5s ease forwards 1.5s;
          }

          @keyframes drawLocation {
            to {
              stroke-dashoffset: 0;
            }
          }

          @keyframes fadeIn {
            to {
              opacity: 1;
            }
          }
        `}</style> */}
      </div>
    );
  }

  return (
    <>
      {/* <Swiper
        spaceBetween={30}
        modules={[Navigation]}
        navigation={{
          nextEl: ".property-by-city-next__active",
          prevEl: ".property-by-city-prev__active",
        }}
        slidesPerView={1}
        breakpoints={{
          300: {
            slidesPerView: 2,
            spaceBetween: 15,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
          1200: {
            slidesPerView: 4,
          },
        }}
      >
        {regions.map((region) => (
          <SwiperSlide key={region.id}>
            <div className="item">
              <div className="feature-style1">
                <div className="feature-img">
                  <Image
                    width={400}
                    height={400}
                    className="w-100 h-100 cover"
                    src={`/images/locations/${region.id}.jpg`}
                    alt={region.title}
                    onError={(e: any) => {
                      e.target.src = "/images/locations/default.jpg";
                    }}
                  />
                </div>
                <div className="feature-content">
                  <div className="top-area">
                    <h6 className="title mb-1">{region.title}</h6>
                    <p className="text">
                      {region.propertyCount} Propriété
                      {region.propertyCount > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="bottom-area">
                    <Link
                      className="ud-btn2"
                      href={`/properties?region=${region.id}`}
                    >
                      Voir les propriétés
                      <i className="fal fa-arrow-right-long" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper> */}

      <div className="rounded-arrow arrowY-center-position">
        <button className="property-by-city-prev__active swiper_button _prev">
          <i className="far fa-chevron-left" />
        </button>
        <button className="property-by-city-next__active swiper_button _next">
          <i className="far fa-chevron-right" />
        </button>
      </div>
    </>
  );
};

export default PropertiesByCities;
