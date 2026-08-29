"use client";

import { PropertyFormData } from "@/types/property";

interface OverViewProps {
  property: PropertyFormData;
}

interface OverviewItem {
  icon: string;
  label: string;
  value: string;
  xs?: boolean;
  color?: string;
}

const OverView = ({ property }: OverViewProps) => {
  const formatValue = (key: string, value: any): string => {
    if (value === null || value === undefined) {
      return "Non spécifié";
    }

    switch (key) {
      case "squareFootage":
        return `${value.toLocaleString()} m²`;
      case "price":
        if (property.listingType === "rent") {
          return property.rentalPrice
            ? `${property.rentalPrice.toLocaleString()} FCFA/mois`
            : "Prix non spécifié";
        }
        return property.price
          ? `${property.price.toLocaleString()} FCFA`
          : "Prix non spécifié";
      default:
        return value.toString();
    }
  };

  const getOverviewData = (): OverviewItem[] => {
    const isTerrain = property.propertyType?.title === "Terrain";

    const basicData: OverviewItem[] = [
      {
        icon: "flaticon-home-1",
        label: "Type de bien",
        value: property.propertyType?.title || "Non spécifié",
      },
      {
        icon: "flaticon-expand",
        label: "Surface",
        value: formatValue("squareFootage", property.squareFootage),
        xs: true,
        color: "#eb6753",
      },
      {
        icon: "flaticon-home-1",
        label: "Statut",
        value: property.status === "available" ? "Disponible" : "Non disponible",
        color: property.status === "available" ? "#28a745" : "#dc3545",
      },
      {
        icon: "flaticon-money-bag",
        label: "Prix",
        value: formatValue("price", property.price),
        color: "#eb6753",
      },
    ];

    if (isTerrain) {
      return basicData;
    }

    return [
      ...basicData,
      {
        icon: "flaticon-bed",
        label: "Chambres",
        value: formatValue("bedrooms", property.bedrooms),
        color: "#eb6753",
      },
      {
        icon: "flaticon-shower",
        label: "Salles de bain",
        value: formatValue("bathrooms", property.bathrooms),
        color: "#eb6753",
      },
      {
        icon: "flaticon-event",
        label: "Année",
        value: formatValue("yearBuilt", property.yearBuilt),
      },
      {
        icon: "flaticon-garage",
        label: "Parking",
        value: formatValue("parkingSpaces", property.parkingSpaces),
        xs: true,
      },
    ];
  };

  const overviewData = getOverviewData();

  return (
    <>
      {overviewData.map((item, index) => (
        <div
          key={index}
          className={`col-sm-6 col-lg-4 ${item.xs ? "mb25-xs" : "mb25"}`}
        >
          <div className="overview-element d-flex align-items-center">
            <span
              className={`icon ${item.icon}`}
              style={{
                color: item.color,
                opacity: item.value.includes("Non spécifié") ? 0.5 : 1,
              }}
            />
            <div className="ml15">
              <h6 className="mb-0 text-dark">{item.label}</h6>
              <p
                className={`text mb-0 fz15 ${
                  item.value.includes("Non spécifié") ? "text-muted" : ""
                }`}
              >
                {item.value}
              </p>
            </div>
          </div>
        </div>
      ))}

      <style jsx>{`
        .overview-element {
          padding: 15px;
          border-radius: 8px;
          transition: all 0.3s ease;
          border: 1px solid #eee;
          background-color: white;
        }

        .overview-element:hover {
          transform: translateY(-2px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          border-color: #eb6753;
        }

        .icon {
          font-size: 24px;
          min-width: 40px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .text-muted {
          opacity: 0.6;
        }

        @media (max-width: 768px) {
          .mb25-xs {
            margin-bottom: 15px !important;
          }

          .overview-element {
            padding: 10px;
          }
        }
      `}</style>
    </>
  );
};

export default OverView;