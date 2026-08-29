"use client";

import { useApi } from "@/lib/api-client";
import { PropertyFormData, PropertyType } from "@/types/property";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.min.css";

const ApartmentType = () => {
  const api = useApi();
  const [types, setTypes] = useState<PropertyType[]>([]);
  const [propertyCounts, setPropertyCounts] = useState<{
    [key: string]: number;
  }>({});
  const [loading, setLoading] = useState(true);

  const typeIcons: { [key: string]: string } = {
    "Villa basse": "flaticon-home-1",
    Duplex: "flaticon-house",
  };

  const fetchTypesAndCounts = useCallback(async () => {
    try {
      const [typesResponse, properties] = await Promise.all([
        api.get<PropertyType[]>("/types"),
        api.get<PropertyFormData[]>("/properties"),
      ]);

      setTypes(typesResponse);

      const counts = typesResponse.reduce(
        (acc, type) => ({
          ...acc,
          [type.id]: (properties as PropertyFormData[]).filter(
            (property) => property.propertyType?.id === type.id
          ).length,
        }),
        {}
      );

      setPropertyCounts(counts);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []); // Pas de dépendances ici

  useEffect(() => {
    fetchTypesAndCounts();
  }, []); // Exécuté une seule fois au montage

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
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
        // navigation={{
        //   nextEl: ".next__active",
        //   prevEl: ".prev__active",
        // }}
        // pagination={{
        //   el: ".pagination__active",
        //   clickable: true,
        // }}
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
                    <h6 className="title">{type.title}</h6>
                    <p className="text mb-0">
                      <span>{propertyCounts[type.id] || 0}</span>{" "}
                      {propertyCounts[type.id] <= 1
                        ? "Propriété"
                        : "Propriétés"}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* <div className="prev__active swiper_button">
        <i className="far fa-arrow-left-long" />
      </div>
      <div className="next__active swiper_button">
        <i className="far fa-arrow-right-long" />
      </div> */}

      <div className="pagination__active swiper-pagination"></div>

      {process.env.NODE_ENV === "development" && (
        <div className="d-none">
          <pre>{JSON.stringify({ types, propertyCounts }, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default ApartmentType;
