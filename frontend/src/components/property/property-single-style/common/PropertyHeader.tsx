"use client";

import { PropertyFormData } from "@/types/property";

interface PropertyHeaderProps {
  property: PropertyFormData;
}

const PropertyHeader = ({ property }: PropertyHeaderProps) => {
  const getPropertyAge = () => {
    const yearBuilt = new Date(property.yearBuilt).getFullYear();
    const currentYear = new Date().getFullYear();
    const age = currentYear - yearBuilt;
    return age > 0 ? `${age} ans` : "Nouvelle construction";
  };

  const getPrice = () => {
    const amount =
      property.listingType === "rent" ? property.rentalPrice : property.price;
    return (
      amount.toLocaleString() +
      " FCFA" +
      (property.listingType === "rent" ? "/mois" : "")
    );
  };

  const getPricePerMeter = () => {
    if (!property.squareFootage) return "0";
    const amount =
      property.listingType === "rent" ? property.rentalPrice : property.price;
    return (
      Math.round(amount / property.squareFootage).toLocaleString() + " FCFA/m²"
    );
  };

  return (
    <>
      <div className="col-lg-8">
        <div className="single-property-content mb30-md">
          <h2 className="sp-lg-title">{property.title}</h2>
          <div className="pd-meta mb15 d-md-flex align-items-center">
            <p className="text fz15 mb-0 bdrr1 pr10 bdrrn-sm">
              {/* {property.address} */}
              {"Adresse non disponible"}
            </p>
            <span className="ff-heading text-thm fz15 bdrr1 pr10 ml0-sm ml10 bdrrn-sm">
              <i className="fas fa-circle fz10 pe-2" />
              {property.listingType === "rent" ? "À louer" : "À vendre"}
            </span>
            <span className="ff-heading bdrr1 fz15 pr10 ml10 ml0-sm bdrrn-sm">
              <i className="far fa-clock pe-2" />
              {getPropertyAge()}
            </span>
            <span className="ff-heading ml10 ml0-sm fz15">
              <i className="flaticon-fullscreen pe-2 align-text-top" />
              {property.squareFootage} m²
            </span>
          </div>
          <div className="property-meta d-flex align-items-center">

                  {property.propertyType.title !== "Terrain" ? (
                    <>
                      <span className="text fz15 me-3">
                        <i className="flaticon-bed pe-2 align-text-top" />
                        {property.bedrooms}{" "}
                        {property.bedrooms > 1 ? "chambres" : "chambre"}
                      </span>
                      <span className="text fz15 me-3">
                        <i className="flaticon-shower pe-2 align-text-top" />
                        {property.bathrooms}{" "}
                        {property.bathrooms > 1 ? "salles de bain" : "salle de bain"}
                      </span>
                    </>
                  ) : (
                    <span className="text fz15">
                      <i className="flaticon-expand pe-2 align-text-top" /> Superficie de {' '}
                      {property.squareFootage  || 0} m²
                    </span>
                  )}

          </div>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="single-property-content">
          <div className="property-action text-lg-end">
            <div className="d-flex mb20 mb10-md align-items-center justify-content-lg-end">
              <button
                className="icon mr10"
                type="button"
                title="Ajouter aux favoris"
              >
                <span className="flaticon-like" />
              </button>
              <button className="icon mr10" type="button" title="Partager">
                <span className="flaticon-share-1" />
              </button>
              <button
                className="icon"
                type="button"
                title="Imprimer"
                onClick={() => window.print()}
              >
                <span className="flaticon-printer" />
              </button>
            </div>
            <h3 className="price mb-0">{getPrice()}</h3>
            <p className="text space fz15">{getPricePerMeter()}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PropertyHeader;
