"use client";

import { useApi } from "@/lib/api-client";
import { PropertyFormData, PropertyType } from "@/types/property";
import Link from "next/link";
import { useCallback, useEffect, useState, useMemo } from "react";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.min.css";
import { useTranslations } from 'next-intl';

const ApartmentType = () => {
  const t = useTranslations('common');
  const api = useApi();
  const [types, setTypes] = useState<PropertyType[]>([]);
  const [properties, setProperties] = useState<PropertyFormData[]>([]);
  const [loading, setLoading] = useState(true);

  const typeIcons: { [key: string]: string } = useMemo(() => ({
    "Villa basse": "flaticon-home-1",
    Duplex: "flaticon-house",
  }), []);

  // Calculer les comptes de propriétés par type une seule fois lorsque les données changent
  const propertyCounts = useMemo(() => {
    return types.reduce(
      (acc, type) => ({
        ...acc,
        [type.id]: properties.filter(
          (property) => property.propertyType?.id === type.id
        ).length,
      }),
      {}
    );
  }, [types, properties]);

  // Séparer les appels API pour éviter les problèmes potentiels
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const typesResponse = await api.get<PropertyType[]>("/types");
      setTypes(typesResponse);
      
      const propertiesResponse = await api.get<PropertyFormData[]>("/properties");
      setProperties(propertiesResponse);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []); // Pas besoin d'inclure api dans les dépendances si elle ne change pas

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">{t('loading')}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="position-relative">
      <Swiper
        className="overflow-visible"
        spaceBetween={30}
        modules={[Navigation, Pagination]}
        pagination={{
          clickable: true,
          el: ".pagination__active",
        }}
        breakpoints={{
          300: {
            slidesPerView: 2,
            spaceBetween: 15,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 15,
          },
          1024: {
            slidesPerView: 4,
          },
          1200: {
            slidesPerView: 5,
          },
        }}
      >
        {types.map((type) => (
          <SwiperSlide key={type.id}>
            <div className="item">
              <Link href={`/property-list?type=${type.id}`}>
                <div className="iconbox-style1">
                  <span
                    className={`icon ${
                      typeIcons[type.title] || "flaticon-home"
                    }`}
                  />
                  <div className="iconbox-content">
                    <h6 className="title text-truncate">{type.title}</h6>
                    <p className="text mb-0">
                      <span>{propertyCounts[type.id] || 0}</span>{" "}
                      {propertyCounts[type.id] <= 1
                        ? t('property')
                        : t('properties')}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Pagination container */}
      <div className="pagination__active swiper-pagination mt15"></div>

      <style jsx>{`
        .pagination__active {
          position: relative;
          text-align: center;
          margin-top: 15px;
          width: 100%;
        }

        /* Style personnalisé pour les points de pagination */
        :global(.pagination__active .swiper-pagination-bullet) {
          width: 8px;
          height: 8px;
          background: #ddd;
          opacity: 1;
          margin: 0 5px;
        }

        :global(.pagination__active .swiper-pagination-bullet-active) {
          background: #eb6753;
        }

        @media (min-width: 768px) {
          .pagination__active {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default ApartmentType;