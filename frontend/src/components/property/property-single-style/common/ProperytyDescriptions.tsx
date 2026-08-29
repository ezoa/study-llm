"use client";

import { PropertyFormData } from "@/types/property";

interface PropertyDescriptionsProps {
  property: PropertyFormData;
}

const PropertyDescriptions = ({ property }: PropertyDescriptionsProps) => {
  const getFullDescription = () => {
    const typeStr = property.listingType === "rent" ? "à louer" : "à vendre";
    const bedroomStr = `${property.bedrooms} chambre${
      property.bedrooms > 1 ? "s" : ""
    }`;
    const bathroomStr = `${property.bathrooms} salle${
      property.bathrooms > 1 ? "s" : ""
    } de bain`;
    const surfaceStr = `${property.squareFootage} m²`;

    return `
      ${property.description}

      Cette propriété ${typeStr} de ${surfaceStr} dispose de ${bedroomStr} et ${bathroomStr}. 
      ${
        property.amenities?.length
          ? `\nLa propriété est équipée de : ${property.amenities.join(", ")}.`
          : ""
      }
      ${
        property.features?.length
          ? `\nCaractéristiques supplémentaires : ${property.features.join(
              ", "
            )}.`
          : ""
      }
    `;
  };

  return (
    <>
      <p className="text mb10">{property.description}</p>
      <div className="agent-single-accordion">
        <div className="accordion accordion-flush" id="accordionFlushExample">
          <div className="accordion-item">
            <div
              id="flush-collapseOne"
              className="accordion-collapse collapse"
              aria-labelledby="flush-headingOne"
              data-bs-parent="#accordionFlushExample"
            >
              <div className="accordion-body p-0">
                <p className="text">{getFullDescription()}</p>
              </div>
            </div>
            <h2 className="accordion-header" id="flush-headingOne">
              <button
                className="accordion-button p-0 collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#flush-collapseOne"
                aria-expanded="false"
                aria-controls="flush-collapseOne"
              >
                Voir plus
              </button>
            </h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default PropertyDescriptions;
