"use client";

import CustomImage from "@/components/common/CustomImage";
import useAuthStore from "@/services/auth.service";
import { useFavoriteService } from "@/services/favorites.service";
import { PropertyFormData } from "@/types/property";
import Link from "next/link";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import EmptyState from "../emptyState";
import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/autoplay';
import { Autoplay, Navigation, Pagination } from "swiper";

interface FeaturedListingsProps {
  data: PropertyFormData[];
  colstyle: boolean;
  onFavoriteUpdate?: (updatedProperty: PropertyFormData) => void;
}

const FeaturedListings: React.FC<FeaturedListingsProps> = ({
  data,
  colstyle,
  onFavoriteUpdate,
}) => {
  const { user, isAuthenticated } = useAuthStore();
  const { addToFavorites, removeFromFavorites } = useFavoriteService();
  const [loadingFavorites, setLoadingFavorites] = useState<{
    [key: string]: boolean;
  }>({});
  const [localData, setLocalData] = useState<PropertyFormData[]>(data);

  useEffect(() => {
    setLocalData(data);
  }, [data]);

  if (!localData || (Array.isArray(localData) && localData.length === 0)) {
    return <EmptyState />;
  }

  const truncateText = (text: string, maxLength: number) => {
    if (!text) return '';
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  const handleFavoriteClick = async (
    propertyId: string,
    isFavorite: boolean
  ) => {
    if (!user) {
      toast.error("Veuillez vous connecter pour ajouter aux favoris");
      return;
    }

    try {
      setLoadingFavorites((prev) => ({ ...prev, [propertyId]: true }));

      if (isFavorite) {
        await removeFromFavorites(propertyId);
        toast.success("Retiré des favoris");
      } else {
        await addToFavorites(propertyId);
        toast.success("Ajouté aux favoris");
      }

      const updatedData = localData.map((property) => {
        if (property.id === propertyId) {
          const updatedProperty = {
            ...property,
            isFavorite: !isFavorite,
          };
          if (onFavoriteUpdate) {
            onFavoriteUpdate(updatedProperty);
          }
          return updatedProperty;
        }
        return property;
      });

      setLocalData(updatedData);

    } catch (error) {
      toast.error("Une erreur est survenue");
      console.error("Error handling favorite:", error);
    } finally {
      setLoadingFavorites((prev) => ({ ...prev, [propertyId]: false }));
    }
  };

  return (
    <>
      <style jsx>{`
        .favorite-listing {
          border: 2px solid #FFD700;
          box-shadow: 0 4px 12px rgba(255, 215, 0, 0.2);
          transform: translateY(-2px);
          transition: all 0.3s ease;
        }
        .favorite-listing:hover {
          box-shadow: 0 6px 16px rgba(255, 215, 0, 0.3);
        }
        .favorite-listing .list-content {
          background-color: #FFFDF0;
        }
        .favorite-tag {
          background-color: #FFD700;
          color: #000;
          padding: 5px 10px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 5px;
          margin-top: 5px;
          z-index: 10;
        }
        .favorite-tag .flaticon-favourite {
          color: #FF4136;
        }
        .favorite-button.is-favorite {
          color: #FF4136;
          transform: scale(1.2);
        }
        .favorite-button.is-favorite:hover {
          color: #FF4136;
          opacity: 0.8;
        }
        .favorite-button {
          transition: all 0.3s ease;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
        }
        .favorite-button:hover {
          transform: scale(1.1);
        }
        .favorite-listing .list-price {
          background-color: #FFD700 !important;
          color: #000 !important;
          font-weight: 600 !important;
        }
        .favorite-listing .list-title {
          color: #2d3436;
          font-weight: 600;
        }
        .favorite-listing .list-text {
          color: #636e72;
        }
        .loading-favorite {
          opacity: 0.7;
          pointer-events: none;
        }

        :global(.list-title) {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin: 0;
          max-width: 100%;
          font-size: 16px;
          line-height: 1.5;
          padding: 0 2px;
        }

        :global(.list-text) {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin: 0;
          max-width: 100%;
          font-size: 14px;
          line-height: 1.5;
          padding: 0 2px;
        }

        :global(.property-carousel) {
          height: 230px;
          width: 100%;
          position: relative;
        }

        :global(.property-carousel .swiper) {
          height: 100%;
          width: 100%;
        }

        :global(.property-carousel .swiper-slide) {
          height: 100%;
          width: 100%;
        }

        :global(.property-carousel .swiper-button-next),
        :global(.property-carousel .swiper-button-prev) {
          color: white;
          background: rgba(0, 0, 0, 0.3);
          width: 30px;
          height: 30px;
          border-radius: 50%;
          opacity: 0;
          transition: all 0.3s ease;
        }

        :global(.property-carousel:hover .swiper-button-next),
        :global(.property-carousel:hover .swiper-button-prev) {
          opacity: 1;
        }

        :global(.property-carousel .swiper-button-next:after),
        :global(.property-carousel .swiper-button-prev:after) {
          font-size: 14px;
        }

        :global(.property-carousel .swiper-pagination-bullet) {
          background: white;
          opacity: 0.7;
        }

        :global(.property-carousel .swiper-pagination-bullet-active) {
          opacity: 1;
        }

        :global(.listing-style1:hover .property-carousel .swiper-button-next),
        :global(.listing-style1:hover .property-carousel .swiper-button-prev) {
          opacity: 1;
        }

        :global(.listCustom .property-carousel) {
          height: 100%;
        }

        :global(.sale-sticker-wrap) {
          position: absolute;
          top: 10px;
          left: 10px;
          z-index: 10;
        }

        :global(.list-price) {
          position: absolute;
          bottom: 15px;
          left: 15px;
          z-index: 10;
          background: rgba(255, 255, 255, 0.9);
          padding: 5px 15px;
          border-radius: 4px;
        }
      `}</style>

      {localData.map((listing: PropertyFormData) => (
        <div
          className={`${colstyle ? "col-sm-12" : "col-sm-6 col-lg-6"}`}
          key={listing.id}
        >
          <div
            className={`
              ${colstyle ? "listing-style1 listCustom listing-type" : "listing-style1"}
              ${listing.isFavorite ? "favorite-listing" : ""}
              ${loadingFavorites[listing.id] ? "loading-favorite" : ""}
            `}
          >
            <div className="list-thumb position-relative">
            {listing.images.length <= 1 ? (
                <CustomImage
                  src={listing.images[0]}
                  alt={listing.title}
                  width={382}
                  height={248}
                  style={{ height: "230px" }}
                  className="w-100 cover"
                />
              ) : (
                <div className="property-carousel">
                  <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{
                      delay: 3000, 
                      disableOnInteraction: true, 
                      pauseOnMouseEnter: false,
                    }}
                    className="mySwiper"
                    loop={true}
                    preventClicks={false}
                    preventClicksPropagation={false}
                    onClick={(swiper, event) => {
                      const target = event.target as HTMLElement;
                      if (
                        target.classList.contains('swiper-button-next') ||
                        target.classList.contains('swiper-button-prev') ||
                        target.classList.contains('swiper-pagination') ||
                        target.classList.contains('swiper-pagination-bullet')
                      ) {
                        event.preventDefault();
                        event.stopPropagation();
                      }
                    }}
                  >
                    {listing.images.map((image, index) => (
                      <SwiperSlide key={index}>
                        <Link href={`/single-v1/${listing.id}`}>
                          <CustomImage
                            src={image}
                            alt={`${listing.title} - Image ${index + 1}`}
                            width={382}
                            height={248}
                            style={{ height: "230px" }}
                            className="w-100 cover"
                          />
                        </Link>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              )}
              <div className="sale-sticker-wrap">
                {listing.isFeatured && (
                  <div className="list-tag fz12">
                    <span className="flaticon-electricity me-2" />
                    FEATURED
                  </div>
                )}
                {listing.isFavorite && (
                  <div className="favorite-tag">
                    <span className="flaticon-favourite" /> En favoris
                  </div>
                )}
              </div>

              <div className={`list-price ${listing.isFavorite ? 'favorite-price' : ''}`}>
                {listing.listingType === "rent"
                  ? `${listing.rentalPrice?.toLocaleString() || 0} FCFA/mois`
                  : `${listing.price?.toLocaleString() || 0} FCFA`}
              </div>
            </div>

            <div className="list-content">
              <Link
                href={`/single-v1/${listing.id}`}
                className="text-decoration-none"
              >
                <div>
                  <h6 className="list-title">
                    {truncateText(listing.title, 50)}
                  </h6>
                  <p className="list-text">
                    {truncateText(listing?.address?.display_name ?? "Adresse non spécifiée", 100)}
                  </p>
                  <div className="list-meta d-flex align-items-center">
                    {listing.propertyType.title !== "Terrain" ? (
                      <>
                        <span className="me-2">
                          <span className="flaticon-bed" /> {listing.bedrooms || 0} ch
                        </span>
                        <span className="me-2">
                          <span className="flaticon-shower" /> {listing.bathrooms || 0} sdb
                        </span>
                        <span>
                          <span className="flaticon-expand" /> {listing.squareFootage || 0} m²
                        </span>
                      </>
                    ) : (
                      <span>
                        <span className="flaticon-expand" /> Superficie {listing.squareFootage || 0} m²
                      </span>
                    )}
                  </div>
                </div>
              </Link>

              <hr className="mt-2 mb-2" />

              <div className="list-meta2 d-flex justify-content-between align-items-center">
                <span className="for-what">
                  {listing.listingType === "rent" ? "À Louer" : "À Vendre"}
                </span>
                <div className="icons d-flex align-items-center">
                  <Link
                    href={`/single-v1/${listing.id}`}
                    className="me-2"
                    aria-label="Voir les détails"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="flaticon-new-tab" />
                  </Link>

                  {!isAuthenticated ? (
                    <div
                      data-bs-toggle="modal"
                      data-bs-target="#loginSignupModal"
                      aria-label="Se connecter"
                      className="cursor-pointer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className={`flaticon-like`} />
                    </div>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFavoriteClick(listing.id, listing.isFavorite);
                      }}
                      className={`favorite-button ${listing.isFavorite ? 'is-favorite' : ''}`}
                      disabled={loadingFavorites[listing.id]}
                      aria-label={listing.isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                    >
                      <span className={`flaticon-like`} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default FeaturedListings;