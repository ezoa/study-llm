"use client";

import React, { useState, useEffect } from "react";
import { Eye, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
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
  const [isMobile, setIsMobile] = useState(false);

  // Détection de l'affichage mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Vérification initiale
    checkIfMobile();
    
    // Ajout du listener pour le redimensionnement
    window.addEventListener('resize', checkIfMobile);
    
    // Nettoyage du listener
    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);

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

  // Affichage des cartes de réservation pour mobile
  if (isMobile) {
    return (
      <div className="reservation-cards-container">
        <div className="row">
          {sortedReservations.map((reservation) => (
            <div key={reservation.id} className="col-6 mb-3">
              <div 
                className="reservation-card bgc-white bdrs12 overflow-hidden h-100 d-flex flex-column position-relative"
                onClick={() => onShowDetails(reservation)}
              >
                {/* Bannière de statut */}
                <div className={`status-banner ${statusColors[reservation.status]}`}>
                  {statusLabels[reservation.status]}
                </div>
                
                {/* Image de la propriété */}
                <div className="position-relative" style={{ height: "120px" }}>
                  <CustomImage
                    src={reservation.property.images[0]}
                    alt={reservation.property.title}
                    fill
                    className="property-image"
                    style={{ objectFit: 'cover' }}
                  />
                  <div className="property-price">
                    {reservation.price.toLocaleString().substring(0, 8)}... FCFA
                    {reservation.property.listingType === 'rent' && <small>/mois</small>}
                  </div>
                </div>
                
                {/* Contenu */}
                <div className="reservation-content p-2 d-flex flex-column flex-grow-1">
                  <div className="property-title mb-1 fw-bold text-truncate">
                    {reservation.property.title}
                  </div>
                  
                  <div className="property-type mb-1 small text-muted d-flex align-items-center">
                    <i className="fas fa-home me-1"></i>
                    <span className="text-truncate">{reservation.property.propertyType.title}</span>
                  </div>
                  
                  <div className="reservation-dates small d-flex mb-1">
                    <div className="d-flex align-items-center flex-grow-1">
                      <i className="far fa-calendar-check me-1 text-success"></i>
                      <span className="text-truncate">
                        {format(new Date(reservation.debut), "d MMM", { locale: fr })}
                      </span>
                    </div>
                    <div className="d-flex align-items-center">
                      <i className="far fa-calendar-times me-1 text-danger"></i>
                      <span className="text-truncate">
                        {format(new Date(reservation.fin), "d MMM", { locale: fr })}
                      </span>
                    </div>
                  </div>
                  
                  <div className="visitor mb-2 small d-flex align-items-center">
                    <i className="far fa-user me-1"></i>
                    <span className="text-truncate">{reservation.userInfo.firstName} {reservation.userInfo.lastName}</span>
                  </div>
                  
                  {/* Actions */}
                  <div className="mt-auto d-flex gap-2 pt-2 border-top" onClick={e => e.stopPropagation()}>
                    <button
                      className="btn btn-sm btn-outline-primary flex-grow-1 d-flex align-items-center justify-content-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        onShowDetails(reservation);
                      }}
                    >
                      {/* <Eye size={14} className="me-1" /> */}
                      <span>Détails</span>
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger flex-grow-1 d-flex align-items-center justify-content-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(reservation.id);
                      }}
                    >
                      {/* <Trash2 size={14} className="me-1" /> */}
                      <span>Supprimer</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <style jsx>{`
          .reservation-card {
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            transition: all 0.2s ease;
            cursor: pointer;
          }

          .reservation-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
          }

          .property-image {
            z-index: 1;
          }

          .property-price {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            background: rgba(0, 0, 0, 0.6);
            color: white;
            padding: 4px 8px;
            font-size: 12px;
            z-index: 2;
          }

          .status-banner {
            position: absolute;
            top: 10px;
            right: 0;
            z-index: 3;
            padding: 2px 8px;
            font-size: 10px;
            text-transform: uppercase;
            font-weight: 600;
            border-top-left-radius: 4px;
            border-bottom-left-radius: 4px;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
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
        `}</style>
      </div>
    );
  }

  // Affichage du tableau pour desktop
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
          <tr key={reservation.id} className="cursor-pointer hover-bg-light" onClick={() => onShowDetails(reservation)}>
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
                  onClick={(e) => {
                    e.stopPropagation();
                    onShowDetails(reservation);
                  }}
                >
                  <Eye size={18} />
                </button>
                <button
                  className="btn btn-link btn-sm p-0 text-danger"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(reservation.id);
                  }}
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