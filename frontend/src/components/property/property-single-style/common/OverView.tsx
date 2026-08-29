"use client";

import { PropertyFormData } from "@/types/property";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Sheet } from "react-modal-sheet";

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
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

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

  const renderOverviewItem = (item: OverviewItem, index: number) => (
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
  );

  return (
    <>
      {isMobile ? (
        <>
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="title fz17 mb-0">Overview</h4>
              <button 
                className="btn-link text-thm"
                onClick={() => setOpen(true)}
              >
                Voir plus
              </button>
            </div>
            <Swiper
              spaceBetween={15}
              slidesPerView={1.2}
              centeredSlides={false}
              className="overview-swiper"
            >
              {overviewData.slice(0, 3).map((item, index) => (
                <SwiperSlide key={index}>
                  {renderOverviewItem(item, index)}
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <Sheet isOpen={isOpen} onClose={() => setOpen(false)}>
            <Sheet.Container>
              <Sheet.Header>
                <div className="text-center py-3">
                  <h4 className="mb-0">Overview</h4>
                </div>
              </Sheet.Header>
              <Sheet.Content>
                <div className="p-4">
                  <div className="row g-3">
                    {overviewData.map((item, index) => (
                      <div key={index} className="col-12">
                        {renderOverviewItem(item, index)}
                      </div>
                    ))}
                  </div>
                </div>
              </Sheet.Content>
            </Sheet.Container>
            <Sheet.Backdrop onTap={() => setOpen(false)} />
          </Sheet>
        </>
      ) : (
        overviewData.map((item, index) => (
          <div
            key={index}
            className={`col-sm-6 col-lg-4 ${item.xs ? "mb25-xs" : "mb25"}`}
          >
            {renderOverviewItem(item, index)}
          </div>
        ))
      )}

      <style jsx>{`
        .overview-element {
          padding: 15px;
          border-radius: 8px;
          transition: all 0.3s ease;
          border: 1px solid #eee;
          background-color: white;
          height: 100%;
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

        .btn-link {
          border: none;
          background: none;
          padding: 0;
          text-decoration: none;
        }

        .text-thm {
          color: #eb6753;
        }

        @media (max-width: 768px) {
          .mb25-xs {
            margin-bottom: 15px !important;
          }

          .overview-element {
            padding: 10px;
          }
          
          :global(.overview-swiper) {
            padding: 10px 0;
            margin: 0 -15px;
          }
          
          :global(.swiper-slide) {
            height: auto;
          }
        }
      `}</style>
    </>
  );
};

export default OverView;