// "use client";

// import { usePropertyForm } from "@/context/PropertyFormContext";
// import { useApi } from "@/lib/api-client";
// import { useEffect, useState } from "react";

// interface AmenityType {
//   id: string;
//   title: string;
//   description: string;
//   enable: boolean;
// }

// interface FeatureType {
//   id: string;
//   title: string;
//   description: string;
//   enable: boolean;
// }

// const Amenities = () => {
//   const api = useApi();
//   const { state, dispatch } = usePropertyForm();
//   const [amenities, setAmenities] = useState<AmenityType[]>([]);
//   const [features, setFeatures] = useState<FeatureType[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [amenitiesData, featuresData] = await Promise.all([
//           api.get<AmenityType[]>("/amneties"),
//           api.get<FeatureType[]>("/features"),
//         ]);

//         setAmenities(amenitiesData);
//         setFeatures(featuresData);
//       } catch (error) {
//         console.error("Erreur lors du chargement des données:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const handleToggleAmenity = (id: string) => {
//     const currentAmenities = state.amenities || [];
//     const updatedAmenities = currentAmenities.includes(id)
//       ? currentAmenities.filter((amenityId) => amenityId !== id)
//       : [...currentAmenities, id];

//     dispatch({
//       type: "UPDATE_FIELD",
//       field: "amenities",
//       value: updatedAmenities,
//     });
//   };

//   const handleToggleFeature = (id: string) => {
//     const currentFeatures = state.features || [];
//     const updatedFeatures = currentFeatures.includes(id)
//       ? currentFeatures.filter((featureId) => featureId !== id)
//       : [...currentFeatures, id];

//     dispatch({
//       type: "UPDATE_FIELD",
//       field: "features",
//       value: updatedFeatures,
//     });
//   };

//   if (loading) {
//     return (
//       <div className="text-center p-4">
//         <div className="spinner-border text-primary" role="status">
//           <span className="visually-hidden">Chargement...</span>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="ps-widget bgc-white bdrs12 p30 overflow-hidden position-relative">
//       {/* Section Équipements */}
//       <div className="mb40">
//         <h5 className="mb20">Équipements</h5>
//         <div className="row">
//           {amenities.map((amenity) => (
//             <div key={amenity.id} className="col-sm-6 col-md-4 mb15">
//               <label className="custom_checkbox d-flex align-items-center">
//                 <input
//                   type="checkbox"
//                   checked={state.amenities?.includes(amenity.id)}
//                   onChange={() => handleToggleAmenity(amenity.id)}
//                 />
//                 <span className="checkmark"></span>
//                 <span className="ms-2">{amenity.title}</span>
//                 {amenity.description && (
//                   <small className="text-muted ms-2">
//                     ({amenity.description})
//                   </small>
//                 )}
//               </label>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Section Caractéristiques */}
//       <div>
//         <h5 className="mb20">Caractéristiques</h5>
//         <div className="row">
//           {features.map((feature) => (
//             <div key={feature.id} className="col-sm-6 col-md-4 mb15">
//               <label className="custom_checkbox d-flex align-items-center">
//                 <input
//                   type="checkbox"
//                   checked={state.features?.includes(feature.id)}
//                   onChange={() => handleToggleFeature(feature.id)}
//                 />
//                 <span className="checkmark"></span>
//                 <span className="ms-2">{feature.title}</span>
//                 {feature.description && (
//                   <small className="text-muted ms-2">
//                     ({feature.description})
//                   </small>
//                 )}
//               </label>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Compteurs */}
//       <div className="mt30 pt20 border-top">
//         <div className="d-flex justify-content-between">
//           <div>
//             <strong>Équipements sélectionnés:</strong>{" "}
//             {state.amenities?.length || 0}
//           </div>
//           <div>
//             <strong>Caractéristiques sélectionnées:</strong>{" "}
//             {state.features?.length || 0}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Amenities;
