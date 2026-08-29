"use client";

import { PropertyResponse, usePropertyService } from "@/services/property.service";
import { PropertyFormData } from "@/types/property";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.min.css";

const EmptyFeaturedState = () => (
  <div className="empty-featured-state text-center py-5">
    <div className="empty-illustration mb-4">
      <svg
        width="150"
        height="150"
        viewBox="0 0 24 24"
        fill="none"
        className="featured-animation"
      >
        <path
          d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
          stroke="#eb6753"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="star-path"
        />
      </svg>
    </div>
    <h3 className="mb-3">Aucune propriété en vedette</h3>
    <p className="text-muted mb-4">
      Revenez bientôt pour découvrir nos meilleures propriétés
    </p>
    <Link href="/property-list" className="ud-btn btn-thm">
      Voir toutes les propriétés
      <i className="fal fa-arrow-right-long ms-2"></i>
    </Link>

    <style jsx>{`
      .empty-featured-state {
        min-height: 300px;
        background: linear-gradient(to bottom, #fff, #f7f7f7);
        border-radius: 15px;
      }

      .featured-animation {
        animation: float 6s ease-in-out infinite;
      }

      .star-path {
        stroke-dasharray: 100;
        stroke-dashoffset: 100;
        animation: draw 2s ease forwards;
      }

      @keyframes draw {
        to {
          stroke-dashoffset: 0;
        }
      }

      @keyframes float {
        0%,
        100% {
          transform: translateY(0) rotate(0deg);
        }
        50% {
          transform: translateY(-20px) rotate(5deg);
        }
      }
    `}</style>
  </div>
);

const FeaturedListings = () => {
  const { fetchProperties } = usePropertyService();
  const [featuredProperties, setFeaturedProperties] = useState<
    PropertyFormData[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeaturedProperties = async () => {
      setLoading(true);
      try {
        const properties: PropertyResponse = await fetchProperties();
        const featured = (properties.items)
          // .filter((prop) => prop.features && prop.features.length > 0)
          .filter((prop) => prop.isFeatured)
          .slice(0, 6); 
        setFeaturedProperties(featured);
      } catch (error) {
        console.error("Error fetching featured properties:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFeaturedProperties();
  }, []); // Ne s'exécute qu'une fois au montage

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (!featuredProperties.length) {
    return <EmptyFeaturedState />;
  }

  return (
    <>
      <Swiper
        spaceBetween={30}
        modules={[Navigation, Pagination]}
        navigation={{
          nextEl: ".featured-next__active",
          prevEl: ".featured-prev__active",
        }}
        pagination={{
          el: ".featured-pagination__active",
          clickable: true,
        }}
        slidesPerView={1}
        breakpoints={{
          300: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 2,
          },
          1200: {
            slidesPerView: 3,
          },
        }}
      >
        {featuredProperties.map((property) => (
          <SwiperSlide key={property.id}>
            <div className="item">
              <div className="listing-style1">
                <div className="list-thumb">
                  <Image
                    width={382}
                    height={248}
                    className="w-100 h-100 cover"
                    src={
                      property.images[0] || "/images/property-placeholder.jpg"
                    }
                    alt={property.title}
                  />
                  <div className="sale-sticker-wrap">
                    <div className="list-tag fz12">
                      <span className="flaticon-electricity me-2" />
                      FEATURED
                    </div>
                  </div>

                  <div className="list-price">
                    {property.listingType === "rent"
                      ? `${property.rentalPrice?.toLocaleString()} FCFA/mois`
                      : `${property.price?.toLocaleString()} FCFA`}
                  </div>
                </div>
                <div className="list-content">
                  <h6 className="list-title">
                    <Link href={`/properties/${property.id}`}>
                      {property.title}
                    </Link>
                  </h6>
                  <p className="list-text">
                    {property.description?.substring(0, 100)}...
                  </p>
                  <div className="list-meta d-flex align-items-center">
                    <a href="#" className="me-2">
                      <span className="flaticon-bed" /> {property.bedrooms} ch
                    </a>
                    <a href="#" className="me-2">
                      <span className="flaticon-shower" /> {property.bathrooms}{" "}
                      sdb
                    </a>
                    <a href="#">
                      <span className="flaticon-expand" />{" "}
                      {property.squareFootage} m²
                    </a>
                  </div>
                  <hr className="mt-2 mb-2" />
                  <div className="list-meta2 d-flex justify-content-between align-items-center">
                    <span className="for-what">
                      {property.listingType === "rent" ? "À Louer" : "À Vendre"}
                    </span>
                    <div className="icons d-flex align-items-center">
                      <Link href={`/properties/${property.id}`}>
                        <span className="flaticon-new-tab ms-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="row align-items-center justify-content-center mt30">
        <div className="col-auto">
          <button className="featured-prev__active swiper_button">
            <i className="far fa-arrow-left-long" />
          </button>
        </div>

        <div className="col-auto">
          <div className="pagination swiper--pagination featured-pagination__active" />
        </div>

        <div className="col-auto">
          <button className="featured-next__active swiper_button">
            <i className="far fa-arrow-right-long" />
          </button>
        </div>
      </div>
    </>
  );
};

export default FeaturedListings;
