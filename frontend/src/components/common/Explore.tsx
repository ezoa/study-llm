"use client";

import { ListingType } from "@/types/property";
import Image from "next/image";
import Link from "next/link";

const Explore = () => {
  const iconboxData = [
    {
      id: 1,
      icon: "/images/icon/property-buy.svg", 
      title: "Acheter une propriété",
      text: "Découvrez des propriétés exclusives à vendre dans les meilleurs quartiers.",
      linkText: "Trouver une propriété",
      type: ListingType.SALE,
    },
    {
      id: 2,
      icon: "/images/icon/property-rent.svg",
      title: "Louer une propriété", 
      text: "Explorez notre sélection de propriétés disponibles à la location.",
      linkText: "Trouver une location",
      type: ListingType.RENT,
    },
    {
      id: 3,
      icon: "/images/icon/property-sell.svg",
      title: "Vente & Location",
      text: "Consultez toutes nos propriétés disponibles à la vente et à la location.",
      linkText: "Voir les propriétés",
      type: ListingType.BOTH,
    },
  ];

  const handleExploreClick = (type: ListingType) => {
    const searchParams = new URLSearchParams({
      listingType: type,
    });
    return `/property-list?${searchParams.toString()}`; 
  };

  return (
    <div className="explore-container">
      {iconboxData.map((item) => (
        <div
          className="explore-item"
          key={item.id}
          data-aos="fade-up"
          data-aos-delay={item.id * 100}
        >
          <div className="iconbox-style2 text-center">
            <div className="icon">
              <Image
                width={150}
                height={150}
                src={item.icon}
                alt={item.title}
                className="hover-scale"
              />
            </div>
            <div className="iconbox-content">
              <h4 className="title">{item.title}</h4>
              <p className="text">{item.text}</p>
              <Link
                href={handleExploreClick(item.type)}
                className="ud-btn btn-white2"
                role="button"
                aria-label={item.linkText}
              >
                {item.linkText}
                <i className="fal fa-arrow-right-long" />
              </Link>
            </div>
          </div>
        </div>
      ))}

      <style jsx>{`
        .explore-container {
          display: flex;
          flex-wrap: nowrap;
          gap: 1rem;
          overflow-x: auto;
          padding: 1rem;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .explore-container::-webkit-scrollbar {
          display: none;
        }

        .explore-item {
          flex: 0 0 auto;
          width: 300px;
          min-width: 280px;
        }

        @media (min-width: 768px) {
          .explore-container {
            flex-wrap: wrap;
            justify-content: center;
            overflow-x: visible;
          }

          .explore-item {
            width: calc(33.333% - 1rem);
          }
        }

        .hover-scale {
          transition: transform 0.3s ease;
        }
        .hover-scale:hover {
          transform: scale(1.05);
        }
        .iconbox-style2 {
          transition: all 0.3s ease;
          border: 1px solid transparent;
          padding: 1rem;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .iconbox-style2:hover {
          border-color: #eb6753;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }
        .ud-btn:hover i {
          transform: translateX(5px);
          transition: transform 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default Explore;
