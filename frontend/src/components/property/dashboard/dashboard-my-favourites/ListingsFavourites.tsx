"use client";

import EmptyState from "@/components/listing/grid-view/emptyState";
import { useFavoriteService } from "@/services/favorites-listing";
import { PropertyFormData } from "@/types/property";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Tooltip as ReactTooltip } from "react-tooltip";

const ListingsFavourites = () => {
  const [favorites, setFavorites] = useState<PropertyFormData[]>([]);
  const { getFavorites, removeFavorite, loading } = useFavoriteService();

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const data = await getFavorites();
      setFavorites(data);
    } catch (error) {
      console.error("Error loading favorites:", error);
      toast.error("Erreur lors du chargement des favoris");
    }
  };

  const handleDeleteListing = async (id: string) => {
    try {
      await removeFavorite(id);
      setFavorites((prev) => prev.filter((item) => item.id !== id));
      toast.success("Retiré des favoris");
    } catch (error) {
      console.error("Error removing favorite:", error);
      toast.error("Erreur lors de la suppression");
    }
  };

  if (loading && favorites.length === 0) {
    return (
      <div className="col-12 text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (favorites.length === 0) {
    return <EmptyState />;
  }

  return (
    <>
      {favorites.map((property) => (
        <div className="col-md-6 col-lg-4 col-xl-3" key={property.id}>
          <div className="listing-style1 style2">
            <div className="list-thumb">
              <Image
                width={382}
                height={248}
                className="w-100 h-100 cover"
                src={property.images[0] || "/images/property-placeholder.jpg"}
                alt={property.title}
              />

              <button
                className="tag-del"
                onClick={() => handleDeleteListing(property.id)}
                data-tooltip-id={`delete-${property.id}`}
              >
                <span className="fas fa-trash-can"></span>
              </button>

              <ReactTooltip
                id={`delete-${property.id}`}
                place="left"
                content="Retirer des favoris"
              />

              <div className="list-price">
                {property.listingType === "rent"
                  ? `${property.rentalPrice?.toLocaleString()} FCFA/mois`
                  : `${property.price?.toLocaleString()} FCFA`}
              </div>
            </div>

            <div className="list-content">
              <h6 className="list-title">
                <Link href={`/single-v1/${property.id}`}>{property.title}</Link>
              </h6>
              <p className="list-text">
                {property.addressDetail || "Adresse non spécifiée"}
              </p>

              <div className="list-meta d-flex align-items-center">
                <span className="me-2">
                  <span className="flaticon-bed" /> {property.bedrooms || 0} ch
                </span>
                <span className="me-2">
                  <span className="flaticon-shower" /> {property.bathrooms || 0}{" "}
                  sdb
                </span>
                <span>
                  <span className="flaticon-expand" />{" "}
                  {property.squareFootage || 0} m²
                </span>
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
                  >
                    <span className="flaticon-new-tab" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default ListingsFavourites;
