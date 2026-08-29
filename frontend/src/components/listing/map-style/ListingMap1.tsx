// "use client";
// import {
//   GoogleMap,
//   Marker,
//   MarkerClusterer,
//   useLoadScript,
//   InfoWindow,
// } from "@react-google-maps/api";
// import { useMemo, useState } from "react";

// import listings from "@/data/listings";
// import Image from "next/image";
// import Link from "next/link";

// const option = {
//   zoomControl: true,
//   disableDefaultUI: true,
//   styles: [
//     {
//       featureType: "all",
//       elementType: "geometry.fill",
//       stylers: [
//         {
//           weight: "2.00",
//         },
//       ],
//     },
//     {
//       featureType: "all",
//       elementType: "geometry.stroke",
//       stylers: [
//         {
//           color: "#9c9c9c",
//         },
//       ],
//     },
//     {
//       featureType: "all",
//       elementType: "labels.text",
//       stylers: [
//         {
//           visibility: "on",
//         },
//       ],
//     },
//     {
//       featureType: "landscape",
//       elementType: "all",
//       stylers: [
//         {
//           color: "#f2f2f2",
//         },
//       ],
//     },
//     {
//       featureType: "landscape",
//       elementType: "geometry.fill",
//       stylers: [
//         {
//           color: "#ffffff",
//         },
//       ],
//     },
//     {
//       featureType: "landscape.man_made",
//       elementType: "geometry.fill",
//       stylers: [
//         {
//           color: "#ffffff",
//         },
//       ],
//     },
//     {
//       featureType: "poi",
//       elementType: "all",
//       stylers: [
//         {
//           visibility: "off",
//         },
//       ],
//     },
//     {
//       featureType: "road",
//       elementType: "all",
//       stylers: [
//         {
//           saturation: -100,
//         },
//         {
//           lightness: 45,
//         },
//       ],
//     },
//     {
//       featureType: "road",
//       elementType: "geometry.fill",
//       stylers: [
//         {
//           color: "#eeeeee",
//         },
//       ],
//     },
//     {
//       featureType: "road",
//       elementType: "labels.text.fill",
//       stylers: [
//         {
//           color: "#7b7b7b",
//         },
//       ],
//     },
//     {
//       featureType: "road",
//       elementType: "labels.text.stroke",
//       stylers: [
//         {
//           color: "#ffffff",
//         },
//       ],
//     },
//     {
//       featureType: "road.highway",
//       elementType: "all",
//       stylers: [
//         {
//           visibility: "simplified",
//         },
//       ],
//     },
//     {
//       featureType: "road.arterial",
//       elementType: "labels.icon",
//       stylers: [
//         {
//           visibility: "off",
//         },
//       ],
//     },
//     {
//       featureType: "transit",
//       elementType: "all",
//       stylers: [
//         {
//           visibility: "off",
//         },
//       ],
//     },
//     {
//       featureType: "water",
//       elementType: "all",
//       stylers: [
//         {
//           color: "#46bcec",
//         },
//         {
//           visibility: "on",
//         },
//       ],
//     },
//     {
//       featureType: "water",
//       elementType: "geometry.fill",
//       stylers: [
//         {
//           color: "#c8d7d4",
//         },
//       ],
//     },
//     {
//       featureType: "water",
//       elementType: "labels.text.fill",
//       stylers: [
//         {
//           color: "#070707",
//         },
//       ],
//     },
//     {
//       featureType: "water",
//       elementType: "labels.text.stroke",
//       stylers: [
//         {
//           color: "#ffffff",
//         },
//       ],
//     },
//   ],
//   scrollwheel: true,
// };
// const containerStyle = {
//   width: "100%",
//   height: "100%",
// };
// export default function ListingMap1() {
//   const [getLocation, setLocation] = useState(null);

//   const { isLoaded } = useLoadScript({
//     googleMapsApiKey: "AIzaSyAAz77U5XQuEME6TpftaMdX0bBelQxXRlM",
//   });
//   const center = useMemo(
//     () => ({ lat: 27.411201277163975, lng: -96.12394824867293 }),
//     []
//   );

//   // add long & lat
//   const locationHandler = (location) => {
//     setLocation(location);
//   };

//   // close handler
//   const closeCardHandler = () => {
//     setLocation(null);
//   };

//   return (
//     <>
//       {!isLoaded ? (
//         <p>Loading...</p>
//       ) : (
//         <GoogleMap
//           mapContainerStyle={containerStyle}
//           center={center}
//           zoom={4}
//           options={option}
//         >
//           <MarkerClusterer>
//             {(clusterer) =>
//               listings.slice(0, 6).map((marker) => (
//                 <Marker
//                   key={marker.id}
//                   position={{
//                     lat: marker.lat,
//                     lng: marker.long,
//                   }}
//                   clusterer={clusterer}
//                   onClick={() => locationHandler(marker)}
//                 ></Marker>
//               ))
//             }
//           </MarkerClusterer>
//           {getLocation !== null && (
//             <InfoWindow
//               position={{
//                 lat: getLocation.lat,
//                 lng: getLocation.long,
//               }}
//               onCloseClick={closeCardHandler}
//             >
//               <div>
//                 <div className="listing-style1">
//                   <div className="list-thumb">
//                     <Image
//                       width={382}
//                       height={248}
//                       className="w-100 h-100 cover"
//                       src={getLocation.image}
//                       alt="listings"
//                     />
//                     <div className="sale-sticker-wrap">
//                       {!getLocation.forRent && (
//                         <div className="list-tag fz12">
//                           <span className="flaticon-electricity me-2" />
//                           FEATURED
//                         </div>
//                       )}
//                     </div>

//                     <div className="list-price">
//                       {getLocation.price} / <span>mo</span>
//                     </div>
//                   </div>
//                   <div className="list-content">
//                     <h6 className="list-title">
//                       <Link href={`/single-v1/${getLocation.id}`}>
//                         {getLocation.title}
//                       </Link>
//                     </h6>
//                     <p className="list-text">{getLocation.location}</p>
//                     <div className="list-meta d-flex align-items-center">
//                       <a href="#">
//                         <span className="flaticon-bed" /> {getLocation.bed} bed
//                       </a>
//                       <a href="#">
//                         <span className="flaticon-shower" /> {getLocation.bath}{" "}
//                         bath
//                       </a>
//                       <a href="#">
//                         <span className="flaticon-expand" /> {getLocation.sqft}{" "}
//                         sqft
//                       </a>
//                     </div>
//                     <hr className="mt-2 mb-2" />
//                     <div className="list-meta2 d-flex justify-content-between align-items-center">
//                       <span className="for-what">For Rent</span>
//                       <div className="icons d-flex align-items-center">
//                         <a href="#">
//                           <span className="flaticon-fullscreen" />
//                         </a>
//                         <a href="#">
//                           <span className="flaticon-new-tab" />
//                         </a>
//                         <a href="#">
//                           <span className="flaticon-like" />
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </InfoWindow>
//           )}
//         </GoogleMap>
//       )}
//     </>
//   );
// }
"use client";

import { useApi } from "@/lib/api-client";
import { GoogleMap, InfoWindow, useLoadScript } from "@react-google-maps/api";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

interface Property {
  id: string;
  title: string;
  description: string;
  listingType: "rent" | "sale";
  price: number;
  rentalPrice: number;
  address: string;
  bedrooms: number;
  bathrooms: number;
  squareFootage: number;
  location: {
    latitude: number;
    longitude: number;
  };
  images: string[];
  isFeatured: boolean;
}

const mapOptions = {
  zoomControl: true,
  disableDefaultUI: true,
  styles: [
    {
      featureType: "all",
      elementType: "geometry.fill",
      stylers: [
        {
          weight: "2.00",
        },
      ],
    },
    {
      featureType: "all",
      elementType: "geometry.stroke",
      stylers: [
        {
          color: "#9c9c9c",
        },
      ],
    },
    {
      featureType: "all",
      elementType: "labels.text",
      stylers: [
        {
          visibility: "on",
        },
      ],
    },
    {
      featureType: "landscape",
      elementType: "all",
      stylers: [
        {
          color: "#f2f2f2",
        },
      ],
    },
    {
      featureType: "landscape",
      elementType: "geometry.fill",
      stylers: [
        {
          color: "#ffffff",
        },
      ],
    },
    {
      featureType: "landscape.man_made",
      elementType: "geometry.fill",
      stylers: [
        {
          color: "#ffffff",
        },
      ],
    },
    {
      featureType: "poi",
      elementType: "all",
      stylers: [
        {
          visibility: "off",
        },
      ],
    },
    {
      featureType: "road",
      elementType: "all",
      stylers: [
        {
          saturation: -100,
        },
        {
          lightness: 45,
        },
      ],
    },
    {
      featureType: "road",
      elementType: "geometry.fill",
      stylers: [
        {
          color: "#eeeeee",
        },
      ],
    },
    {
      featureType: "road",
      elementType: "labels.text.fill",
      stylers: [
        {
          color: "#7b7b7b",
        },
      ],
    },
    {
      featureType: "road",
      elementType: "labels.text.stroke",
      stylers: [
        {
          color: "#ffffff",
        },
      ],
    },
    {
      featureType: "road.highway",
      elementType: "all",
      stylers: [
        {
          visibility: "simplified",
        },
      ],
    },
    {
      featureType: "road.arterial",
      elementType: "labels.icon",
      stylers: [
        {
          visibility: "off",
        },
      ],
    },
    {
      featureType: "transit",
      elementType: "all",
      stylers: [
        {
          visibility: "off",
        },
      ],
    },
    {
      featureType: "water",
      elementType: "all",
      stylers: [
        {
          color: "#46bcec",
        },
        {
          visibility: "on",
        },
      ],
    },
    {
      featureType: "water",
      elementType: "geometry.fill",
      stylers: [
        {
          color: "#c8d7d4",
        },
      ],
    },
    {
      featureType: "water",
      elementType: "labels.text.fill",
      stylers: [
        {
          color: "#070707",
        },
      ],
    },
    {
      featureType: "water",
      elementType: "labels.text.stroke",
      stylers: [
        {
          color: "#ffffff",
        },
      ],
    },
  ],
  scrollwheel: true,
};

const containerStyle = {
  width: "100%",
  height: "100%",
};

const abidjanCenter = { lat: 5.34939, lng: -4.01705 };

export default function ListingMap1() {
  const api = useApi();
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null
  );
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
      "AIzaSyAAz77U5XQuEME6TpftaMdX0bBelQxXRlM",
  });

  // Charger les propriétés
  const loadProperties = async () => {
    try {
      const data = await api.get<Property[]>("/properties");
      setProperties(
        data.filter(
          (prop) => prop.location?.latitude && prop.location?.longitude
        )
      );
    } catch (error) {
      console.error("Error loading properties:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Calculer le centre de la carte basé sur les propriétés
  const center = useMemo(() => {
    if (properties.length === 0) return abidjanCenter;

    const bounds = new google.maps.LatLngBounds();
    properties.forEach((property) => {
      bounds.extend({
        lat: property.location.latitude,
        lng: property.location.longitude,
      });
    });

    return bounds.getCenter().toJSON();
  }, [properties]);

  if (!isLoaded || isLoading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement de la carte...</span>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={12}
      options={mapOptions}
    >
      {/* <MarkerClusterer>
        {(clusterer) =>
          properties.map((property) => (
            <Marker
              key={property.id}
              position={{
                lat: property.location.latitude,
                lng: property.location.longitude,
              }}
              clusterer={clusterer}
              onClick={() => setSelectedProperty(property)}
            />
          ))
        }
      </MarkerClusterer> */}

      {selectedProperty && (
        <InfoWindow
          position={{
            lat: selectedProperty.location.latitude,
            lng: selectedProperty.location.longitude,
          }}
          onCloseClick={() => setSelectedProperty(null)}
        >
          <div className="listing-style1">
            <div className="list-thumb">
              <Image
                width={382}
                height={248}
                className="w-100 h-100 cover"
                src={
                  selectedProperty.images[0] ||
                  "/images/property-placeholder.jpg"
                }
                alt={selectedProperty.title}
              />
              {selectedProperty.isFeatured && (
                <div className="sale-sticker-wrap">
                  <div className="list-tag fz12">
                    <span className="flaticon-electricity me-2" />
                    FEATURED
                  </div>
                </div>
              )}

              <div className="list-price">
                {selectedProperty.listingType === "rent"
                  ? `${selectedProperty.rentalPrice.toLocaleString()} FCFA/mois`
                  : `${selectedProperty.price.toLocaleString()} FCFA`}
              </div>
            </div>

            <div className="list-content">
              <h6 className="list-title">
                <Link href={`/single-v5/${selectedProperty.id}`}>
                  {selectedProperty.title}
                </Link>
              </h6>
              <p className="list-text">{selectedProperty.address}</p>

              <div className="list-meta d-flex align-items-center">
                <span className="me-2">
                  <span className="flaticon-bed" /> {selectedProperty.bedrooms}{" "}
                  ch
                </span>
                <span className="me-2">
                  <span className="flaticon-shower" />{" "}
                  {selectedProperty.bathrooms} sdb
                </span>
                <span>
                  <span className="flaticon-expand" />{" "}
                  {selectedProperty.squareFootage} m²
                </span>
              </div>

              <hr className="mt-2 mb-2" />

              <div className="list-meta2 d-flex justify-content-between align-items-center">
                <span className="for-what">
                  {selectedProperty.listingType === "rent"
                    ? "À Louer"
                    : "À Vendre"}
                </span>
                <div className="icons d-flex align-items-center">
                  <Link href={`/single-v5/${selectedProperty.id}`}>
                    <span className="flaticon-new-tab" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}
