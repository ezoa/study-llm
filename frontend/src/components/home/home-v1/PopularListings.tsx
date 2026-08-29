"use client";

import CustomImage from "@/components/common/CustomImage";
import useAuthStore from "@/services/auth.service";
import { useFavoriteService } from "@/services/favorites.service";
import { PropertyFormData } from "@/types/property";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.min.css";
import { toast } from "react-hot-toast";

interface PopularListingsProps {
  data: PropertyFormData[];
}

const PopularListings = ({ data }: PopularListingsProps) => {
  const { user, isAuthenticated } = useAuthStore();
  const { addToFavorites, removeFromFavorites } = useFavoriteService();
  const [loadingFavorites, setLoadingFavorites] = useState<{
    [key: string]: boolean;
  }>({});
  const [localData, setLocalData] = useState<PropertyFormData[]>(data);

  useEffect(() => {
    setLocalData(data);
  }, [data]);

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

      setLocalData(prevData =>
        prevData.map(property =>
          property.id === propertyId
            ? { ...property, isFavorite: !isFavorite }
            : property
        )
      );
    } catch (error) {
      toast.error("Une erreur est survenue");
      console.error("Error handling favorite:", error);
    } finally {
      setLoadingFavorites((prev) => ({ ...prev, [propertyId]: false }));
    }
  };

  return (
    <>
      <Swiper
        spaceBetween={30}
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
            slidesPerView: 4,
          },
        }}
      >
        {localData.slice(0, 8).map((property) => (
          <SwiperSlide key={property.id}>
            <div className="item">
              <div
                className={`listing-style1 ${property.isFavorite ? 'favorite-listing' : ''} ${
                  loadingFavorites[property.id] ? 'loading-favorite' : ''
                }`}
              >
                <div className="list-thumb">
                  <div className="image-wrapper">
                    <CustomImage
                      src={property.images[0]}
                      alt={property.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      priority
                      className="w-100 cover"
                    />
                  </div>

                  <div className="sale-sticker-wrap">
                    {property.isFeatured && (
                      <div className="list-tag fz12">
                        <span className="flaticon-electricity me-2" />
                        FEATURED
                      </div>
                    )}
                    {property.isFavorite && (
                      <div className="favorite-tag">
                        <span className="flaticon-favourite" /> En favoris
                      </div>
                    )}
                  </div>

                  <div className={`list-price ${property.isFavorite ? 'favorite-price' : ''}`}>
                    {property.listingType === "rent"
                      ? `${property.rentalPrice?.toLocaleString() || 0} FCFA/mois`
                      : `${property.price?.toLocaleString() || 0} FCFA`}
                  </div>
                </div>

                <div className="list-content">
                  <h6 className="list-title">
                    <Link href={`/single-v1/${property.id}`}>
                      {property.title.length > 50 ? `${property.title.substring(0, 20)}...` : property.title}
                    </Link>
                  </h6>
                  <p className="list-text">
                    {property.description.length > 100 ? `${property.description.substring(0, 60)}...` : property.description}
                  </p>
                  <div className="list-meta d-flex align-items-center">
                    {property.propertyType.title !== "Terrain" ? (
                      <>
                        <span className="me-2">
                          <span className="flaticon-bed" /> {property.bedrooms || 0} ch
                        </span>
                        <span className="me-2">
                          <span className="flaticon-shower" /> {property.bathrooms || 0} sdb
                        </span>
                        <span>
                          <span className="flaticon-expand" /> {property.squareFootage || 0} m²
                        </span>
                      </>
                    ) : (
                      <span>
                        <span className="flaticon-expand" /> Superficie {property.squareFootage || 0} m²
                      </span>
                    )}
                  </div>
                  <hr className="mt-2 mb-2" />
                  <div className="list-meta2 d-flex justify-content-between align-items-center">
                    <span className="for-what">
                      {property.listingType === "rent" ? "À Louer" : "À Vendre"}
                    </span>
                    <div className="icons d-flex align-items-center">
                      <Link
                        href={`/single-v1/${property.id}`}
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
                          <span className="flaticon-like" />
                        </div>
                      ) : (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleFavoriteClick(property.id, property.isFavorite);
                          }}
                          className={`favorite-button ${property.isFavorite ? 'is-favorite' : ''}`}
                          disabled={loadingFavorites[property.id]}
                          aria-label={property.isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                        >
                          <span className="flaticon-like" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx>{`
        .list-thumb {
          position: relative;
          padding-top: 75%;
          overflow: hidden;
          border-radius: 8px 8px 0 0;
        }

        .image-wrapper {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
        }

        :global(.image-wrapper > img) {
          object-fit: cover;
        }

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

        .list-title {
          margin: 0;
          width: 100%;
        }

        .list-title a {
          display: block;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
        }

        .list-text {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin: 0;
          max-width: 100%;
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
        }

        .favorite-tag .flaticon-favourite {
          color: #FF4136;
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

        .favorite-button.is-favorite {
          color: #FF4136;
          transform: scale(1.2);
        }

        .favorite-button.is-favorite:hover {
          opacity: 0.8;
        }

        .loading-favorite {
          opacity: 0.7;
          pointer-events: none;
        }

        .favorite-listing .list-price {
          background-color: #FFD700 !important;
          color: #000 !important;
          font-weight: 600 !important;
        }
      `}</style>
    </>
  );
};

export default PopularListings;