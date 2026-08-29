"use client";

import CustomImage from "@/components/common/CustomImage";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/autoplay';
import { Autoplay, Navigation, Pagination } from "swiper";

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
      amenity: string;
      road: string;
      suburb: string;
      city: string;
      state_district: string;
      state: string;
      country: string;
      country_code: string;
    };
  }
  
  interface Property {
    id: string;
    title: string;
    description: string;
    propertyType: PropertyType;
    listingType: "rent" | "sale";
    status: "available" | "unavailable";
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
    furnishingStatus: "furnished" | "unfurnished";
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
    userType: string;
    agency: any | null;
    adminAgency: boolean;
    enable: boolean;
    createdAt: string;
    updatedAt: string;
    lastConnexion: string;
  }
  
 export interface Visit {
    id: string;
    wishDate: string;
    description: string;
    property: Property;
    status: "new" | "accepted" | "rejected" | "cancelled";
    userInfo: UserInfo;
    owner: string;
    enable: boolean;
    createdAt: string;
    updatedAt: string;
  }


const VisitDetailsModal = ({ visit, isOpen, onClose }: { 
    visit: Visit | null; 
    isOpen: boolean; 
    onClose: () => void 
  }) => {
    if (!isOpen || !visit) return null;
  
    return (
      <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Détails de la visite</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>
            <div className="modal-body">
              <div className="visit-details">
                {/* Section Propriété */}
                <div className="section-property mb-4">
                  <div className="property-card p-3 border rounded">
                    <div className="property-images mb-3">
                      <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{
                          delay: 3000,
                          disableOnInteraction: false,
                          pauseOnMouseEnter: true,
                        }}
                        className="mySwiper"
                        loop={visit.property.images.length > 1}
                      >
                        {visit.property.images.map((image, index) => (
                          <SwiperSlide key={index}>
                            <div className="property-image-container" style={{ height: '300px', position: 'relative' }}>
                              <CustomImage
                                src={image}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                style={{ objectFit: 'cover' }}
                                alt={`${visit.property.title} - Image ${index + 1}`}
                              />
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
                    <h5 className="property-title mb-2">{visit.property.title}</h5>
                    <p className="property-address small text-muted mb-3">
                      <i className="fas fa-map-marker-alt me-2"></i>
                      {visit.property.addressDetail}
                    </p>
                    <div className="property-details">
                      <div className="row g-3">
                        <div className="col-sm-6">
                          <div className="detail-item">
                            <span className="label">Type de bien:</span>
                            <span className="value">{visit.property.propertyType.title}</span>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="detail-item">
                            <span className="label">Type d'offre:</span>
                            <span className="value">{visit.property.listingType === 'rent' ? 'Location' : 'Vente'}</span>
                          </div>
                        </div>
                        {visit.property.listingType === 'rent' ? (
                          <div className="col-sm-6">
                            <div className="detail-item">
                              <span className="label">Prix de location:</span>
                              <span className="value">{visit.property.rentalPrice.toLocaleString()} FCFA/mois</span>
                            </div>
                          </div>
                        ) : (
                          <div className="col-sm-6">
                            <div className="detail-item">
                              <span className="label">Prix de vente:</span>
                              <span className="value">{visit.property.price.toLocaleString()} FCFA</span>
                            </div>
                          </div>
                        )}
                        <div className="col-sm-6">
                          <div className="detail-item">
                            <span className="label">Superficie:</span>
                            <span className="value">{visit.property.squareFootage} m²</span>
                          </div>
                        </div>
                        {visit.property.propertyType.title !== "Terrain" && (
                          <>
                            <div className="col-sm-6">
                              <div className="detail-item">
                                <span className="label">Chambres:</span>
                                <span className="value">{visit.property.bedrooms}</span>
                              </div>
                            </div>
                            <div className="col-sm-6">
                              <div className="detail-item">
                                <span className="label">Salles de bain:</span>
                                <span className="value">{visit.property.bathrooms}</span>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
  
                {/* Section Visite */}
                <div className="section-visit mb-4">
                  <h6 className="section-title">Détails de la visite</h6>
                  <div className="visit-info p-3 border rounded">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Date de visite:</span>
                          <span className="value">
                            {/* {format(new Date(visit.wishDate), "PPPp", { locale: fr })} */}
                          </span>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Statut:</span>
                          {/* <span className={`pending-style ${statusColors[visit.status]}`}>
                            {statusLabels[visit.status]}
                          </span> */}
                        </div>
                      </div>
                      {visit.description && (
                        <div className="col-12">
                          <div className="detail-item">
                            <span className="label">Description:</span>
                            <p className="value mb-0">{visit.description}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
  
                {/* Section Demandeur */}
                <div className="section-visitor">
                  <h6 className="section-title">Informations du demandeur</h6>
                  <div className="visitor-info p-3 border rounded">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Nom complet:</span>
                          <span className="value">
                            {visit.userInfo.firstName} {visit.userInfo.lastName}
                          </span>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Téléphone:</span>
                          <span className="value">{visit.userInfo.contact}</span>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Email:</span>
                          <span className="value">{visit.userInfo.email}</span>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Type de compte:</span>
                          <span className="value">{visit.userInfo.userType}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  
        <style jsx>{`
          .section-title {
            font-weight: 600;
            margin-bottom: 1rem;
            color: #484848;
          }
  
          .detail-item {
            margin-bottom: 0.5rem;
          }
  
          .detail-item .label {
            display: block;
            font-size: 0.875rem;
            color: #6c757d;
            margin-bottom: 0.25rem;
          }
  
          .detail-item .value {
            font-weight: 500;
            color: #2d3436;
          }
  
          .property-card {
            background-color: #fff;
          }
  
          .property-title {
            font-size: 1.25rem;
            font-weight: 600;
            color: #2d3436;
          }
  
          .mySwiper {
            border-radius: 8px;
            overflow: hidden;
          }
  
          .modal-dialog {
            max-width: 800px;
          }
        `}</style>
      </div>
    );
  };

  export default VisitDetailsModal;