"use client";

import React, { useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
// import { Reservation } from "@/types/reservation";
import CustomImage from "@/components/common/CustomImage";


// Types de base
interface PropertyType {
  id: string;
  title: string;
  description: string;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Address {
  place_id: number;
  licence: string;
  osm_type: string;
  osm_id: number;
  lat: string;
  lon: string;
  display_name: string;
  address: {
    amenity?: string;
    road?: string;
    suburb?: string;
    city: string;
    state_district: string;
    state: string;
    country: string;
    country_code: string;
  };
  boundingbox: string[];
}

interface Property {
  id: string;
  title: string;
  description: string;
  propertyType: PropertyType;
  listingType: 'rent' | 'sale';
  status: 'available' | 'unavailable';
  address: Address;
  addressDetail: string;
  price: number;
  rentalPrice: number;
  squareFootage: number;
  bedrooms: number;
  bathrooms: number;
  halfBaths: number;
  yearBuilt: string;
  floors: number;
  parkingSpaces: number;
  furnishingStatus: 'furnished' | 'unfurnished';
  features: string[];
  images: string[];
  thumbnails: string[];
  videos: string[];
  virtualTour: string;
  maintenanceFee: number;
  propertyTax: number;
  insuranceCost: number;
  isPetFriendly: boolean;
  isSmokingAllowed: boolean;
  rating: number;
  enable: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

interface UserInfo {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  userType: 'USER' | 'AGENT' | 'ADMIN';
  agency: any | null;
  adminAgency: boolean;
  enable: boolean;
  createdAt: string;
  updatedAt: string;
  lastConnexion: string;
}

// Le modèle principal de réservation
export interface Reservation {
  id: string;
  debut: string;            // Date ISO de début
  fin: string;             // Date ISO de fin
  description: string;
  price: number;           // Prix total de la réservation
  status: 'available' | 'occupied' | 'cancelled' | 'completed';
  property: Property;      // Propriété réservée
  userInfo: UserInfo;      // Information sur le locataire
  owner: string;          // ID du propriétaire
  paymentStatus?: 'pending' | 'partial' | 'completed';
  paymentHistory?: {
    amount: number;
    date: string;
    status: 'success' | 'failed';
    method: string;
    reference: string;
  }[];
  checkInDetails?: {
    expectedTime: string;
    actualTime?: string;
    notes?: string;
  };
  checkOutDetails?: {
    expectedTime: string;
    actualTime?: string;
    notes?: string;
  };
  specialRequests?: string[];
  cancellationReason?: string;
  cancellationDate?: string;
  refundAmount?: number;
  reviews?: {
    rating: number;
    comment: string;
    date: string;
    userId: string;
  }[];
  enable: boolean;
  createdAt: string;
  updatedAt: string;
}

// Type pour les filtres de réservation
interface ReservationFilters {
  status?: Reservation['status'];
  startDate?: string;
  endDate?: string;
  propertyId?: string;
  userId?: string;
  sortBy?: 'date' | 'price' | 'status';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}





interface ReservationsTableProps {
  reservations: Reservation[];
  currentPage: number;
  totalPages: number;
  onDelete: (id: string) => void;
  onShowDetails: (reservation: Reservation) => void;
  isLoading: boolean;
}

const statusColors = {
  available: "style1",
  occupied: "style2",
  cancelled: "style3",
  completed: "style4",
};

export const statusLabels = {
  available: "Disponible",
  occupied: "Occupée",
  cancelled: "Annulée",
  completed: "Terminée",
};

const ReservationsTable: React.FC<ReservationsTableProps> = ({
  reservations,
  onDelete,
  onShowDetails,
  isLoading,
}) => {
  // Trier les réservations par date de début (les plus récentes en premier)
  const sortedReservations = [...reservations].sort(
    (a, b) => new Date(b.debut).getTime() - new Date(a.debut).getTime()
  );

  if (isLoading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (sortedReservations.length === 0) {
    return (
      <div className="text-center py-4">
        <i className="far fa-calendar-times text-muted mb-3" style={{ fontSize: '3rem' }}></i>
        <h4 className="mb-2">Aucune réservation</h4>
        <p className="text-muted">Vous n'avez pas encore de réservation.</p>
      </div>
    );
  }

  return (
    <table className="table-style3 table">
      <thead className="t-head">
        <tr>
          <th scope="col">Période</th>
          <th scope="col">Propriété</th>
          <th scope="col">Type</th>
          <th scope="col">Prix</th>
          <th scope="col">Utilisateur</th>
          <th scope="col">Statut</th>
          <th scope="col">Action</th>
        </tr>
      </thead>
      <tbody className="t-body">
        {sortedReservations.map((reservation) => (
          <tr key={reservation.id} className="cursor-pointer hover-bg-light">
            <td className="vam">
              <div>
                <div>Du: {format(new Date(reservation.debut), "PPP", { locale: fr })}</div>
                <div>Au: {format(new Date(reservation.fin), "PPP", { locale: fr })}</div>
              </div>
            </td>
            <td className="vam">
              <div className="property-info d-flex align-items-center gap-2">
                <div className="property-thumbnail" style={{ width: '60px', height: '40px', position: 'relative', overflow: 'hidden', borderRadius: '4px' }}>
                  <CustomImage
                    src={reservation.property.images[0]}
                    alt={reservation.property.title}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="property-text">
                  <strong className="d-block text-truncate" style={{ maxWidth: '200px' }}>
                    {reservation.property.title}
                  </strong>
                  <small className="text-muted text-truncate d-block" style={{ maxWidth: '200px' }}>
                    {reservation.property.address.address.city}
                  </small>
                </div>
              </div>
            </td>
            <td className="vam">{reservation.property.propertyType.title}</td>
            <td className="vam">
              <div className="text-nowrap font-weight-medium">
                {reservation.price.toLocaleString()} FCFA
                {reservation.property.listingType === 'rent' && <small className="d-block text-muted">/mois</small>}
              </div>
            </td>
            <td className="vam">
              <div>
                {reservation.userInfo.firstName} {reservation.userInfo.lastName}
                <small className="d-block text-muted">{reservation.userInfo.contact}</small>
              </div>
            </td>
            <td className="vam">
              <span className={`pending-style ${statusColors[reservation.status]}`}>
                {statusLabels[reservation.status]}
              </span>
            </td>
            <td className="vam">
              <div className="d-flex gap-2" onClick={e => e.stopPropagation()}>
                <button
                  className="btn btn-link btn-sm p-0 text-primary"
                  onClick={() => onShowDetails(reservation)}
                >
                  <Eye size={18} />
                </button>
                <button
                  className="btn btn-link btn-sm p-0 text-danger"
                  onClick={() => onDelete(reservation.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>

      <style jsx>{`
        .property-info strong {
          color: #2d3436;
          font-weight: 600;
        }

        .property-info small {
          font-size: 0.875rem;
        }

        .pending-style {
          padding: 0.25rem 0.75rem;
          border-radius: 50px;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .style1 {
          background-color: #e3f2fd;
          color: #2196f3;
        }

        .style2 {
          background-color: #e8f5e9;
          color: #4caf50;
        }

        .style3 {
          background-color: #ffebee;
          color: #f44336;
        }

        .style4 {
          background-color: #fafafa;
          color: #9e9e9e;
        }

        .hover-bg-light:hover {
          background-color: #f8f9fa;
        }

        .cursor-pointer {
          cursor: pointer;
        }
      `}</style>
    </table>
  );
};

export default ReservationsTable;



// import React, { useState } from "react";
// import { MoreVertical, Eye, Trash2 } from "lucide-react";
// import { format } from "date-fns";
// import { fr } from "date-fns/locale";
// import { Reservation } from "@/types/reservation";

// interface ReservationsTableProps {
//   reservations: Reservation[];
//   currentPage: number;
//   totalPages: number;
//   onDelete: (id: string) => void;
//   onShowDetails: (reservation: Reservation) => void;
//   isLoading: boolean;
// }

// const ReservationsTable: React.FC<ReservationsTableProps> = ({
//   reservations,
//   currentPage,
//   totalPages,
//   onDelete,
//   onShowDetails,
//   isLoading,
// }) => {
//   const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);

//   // Formater la date de manière élégante
//   const formatDate = (dateString: string): string => {
//     return format(new Date(dateString), "EEEE d MMMM yyyy 'à' HH:mm", {
//       locale: fr,
//     });
//   };

//   // Trier les réservations par date de début (les plus récentes en premier)
//   const sortedReservations = reservations.sort(
//     (a, b) => new Date(b.debut).getTime() - new Date(a.debut).getTime()
//   );

//   // Gérer le menu déroulant des actions
//   const toggleDropdown = (reservationId: string) => {
//     setDropdownOpen(dropdownOpen === reservationId ? null : reservationId);
//   };

//   // Afficher les détails de la réservation
//   const showDetails = (reservation: Reservation) => {
//     onShowDetails(reservation);
//     setDropdownOpen(null);
//   };

//   // Préparer la suppression
//   const handleDelete = (reservation: Reservation) => {
//     onDelete(reservation.id);
//     setDropdownOpen(null);
//   };

//   if (isLoading) {
//     return (
//       <div className="text-center py-10">
//         <div className="spinner-border" role="status">
//           <span className="visually-hidden">Chargement...</span>
//         </div>
//       </div>
//     );
//   }

//   if (reservations.length === 0) {
//     return (
//       <div className="alert alert-info text-center">
//         Aucune réservation trouvée
//       </div>
//     );
//   }

//   return (
//     <table className="table-style3 table">
//       <thead className="t-head">
//         <tr>
//           <th scope="col">Date de visite</th>
//           <th scope="col">Prix</th>
//           <th scope="col">Statut</th>
//           <th scope="col">Utilisateur</th>
//           <th scope="col">Action</th>
//         </tr>
//       </thead>
//       <tbody className="t-body">
//         {sortedReservations.map((reservation) => (
//           <tr key={reservation.id}>
//             <td className="vam">{formatDate(reservation.debut)}</td>
//             <td className="vam">{reservation.price.toLocaleString()} €</td>
//             <td className="vam">
//               <span
//                 className={`pending-style ${
//                   reservation.status === "occupied" ? "style1" : "style2"
//                 }`}
//               >
//                 {reservation.status === "occupied" ? "Occupé" : "Disponible"}
//               </span>
//             </td>
//             <td className="vam">
//               {reservation.userInfo.firstName} {reservation.userInfo.lastName}
//             </td>
//             <td className="vam">
//               <div className="d-flex">
//                 <a
//                   href="#"
//                   className="icon me-2"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     showDetails(reservation);
//                   }}
//                 >
//                   <Eye className="bx bx-show" />
//                 </a>

//                 <a
//                   href="#"
//                   className="icon"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     handleDelete(reservation);
//                   }}
//                 >
//                   <Trash2 className="bx bx-trash" />
//                 </a>
//               </div>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// };

// export default ReservationsTable;
