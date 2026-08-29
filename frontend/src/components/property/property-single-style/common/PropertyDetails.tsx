"use client";

import { PropertyFormData } from "@/types/property";

interface PropertyDetailsProps {
  property: PropertyFormData;
}

const PropertyDetails = ({ property }: PropertyDetailsProps) => {
  const getPrice = () => {
    if (property.listingType === "rent") {
      return `${property.rentalPrice.toLocaleString()} FCFA/mois`;
    }
    return `${property.price.toLocaleString()} FCFA`;
  };

  const getDetailsColumns = () => {
    const isTerrain = property.propertyType?.title === "Terrain";

    // Détails communs pour tous les types de biens
    const commonDetails = [
      {
        label: "Identifiant",
        value: property.id.slice(0, 8),
      },
      {
        label: "Prix",
        value: getPrice(),
      },
      {
        label: "Superficie",
        value: `${property.squareFootage} m²`,
      },
      {
        label: "Type de bien",
        value: property.propertyType?.title || "Non spécifié",
      },
      {
        label: "Statut",
        value: property.listingType === "rent" ? "À louer" : "À vendre",
      },
      {
        label: "Disponibilité",
        value: property.status === "available" ? "Disponible" : "Non disponible",
      },
    ];

    if (isTerrain) {
      // Pour les terrains, on divise les détails communs en deux colonnes
      const midPoint = Math.ceil(commonDetails.length / 2);
      return [
        commonDetails.slice(0, midPoint),
        commonDetails.slice(midPoint)
      ];
    }

    // Pour les autres types de biens, on ajoute les détails spécifiques
    return [
      [
        {
          label: "Identifiant",
          value: property.id.slice(0, 8),
        },
        {
          label: "Prix",
          value: getPrice(),
        },
        {
          label: "Superficie",
          value: `${property.squareFootage} m²`,
        },
        {
          label: "Salles de bain",
          value: property.bathrooms,
        },
        {
          label: "Chambres",
          value: property.bedrooms,
        },
      ],
      [
        {
          label: "Places de parking",
          value: property.parkingSpaces,
        },
        {
          label: "Année de construction",
          value: property.yearBuilt || "Non spécifiée",
        },
        {
          label: "Type de bien",
          value: property.propertyType?.title || "Non spécifié",
        },
        {
          label: "Statut",
          value: property.listingType === "rent" ? "À louer" : "À vendre",
        },
        {
          label: "Disponibilité",
          value:
            property.status === "available" ? "Disponible" : "Non disponible",
        },
      ],
    ];
  };

  const columns = getDetailsColumns();

  return (
    <div className="row">
      {columns.map((column, columnIndex) => (
        <div key={columnIndex} className="col-md-6 col-xl-6">
          {column.map((detail, index) => (
            <div key={index} className="d-flex justify-content-between">
              <div className="pd-list">
                <p className="fw600 mb10 ff-heading dark-color">
                  {detail.label}
                </p>
              </div>
              <div className="pd-list">
                <p className="text mb10">
                  {typeof detail.value === "number"
                    ? detail.value.toLocaleString()
                    : detail.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      ))}

      <style jsx>{`
        .pd-list p {
          margin-bottom: 1rem;
        }
        
        .dark-color {
          color: #484848;
        }
        
        .text {
          color: #6c757d;
        }
        
        @media (max-width: 768px) {
          .col-md-6 {
            margin-bottom: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default PropertyDetails;