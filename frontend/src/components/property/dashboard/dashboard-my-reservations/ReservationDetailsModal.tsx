import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/autoplay';
import { Autoplay, Navigation, Pagination } from "swiper";
// import frLocale from '@fullcalendar/core/locales/fr';
import { Reservation } from "./ReservationsTable";
import CustomImage from "@/components/common/CustomImage";
import { format } from "date-fns/format";
import { fr } from "date-fns/locale";
import { statusColors, statusLabels } from "@/components/visits/VisitsDataTable";

interface ReservationDetailsModalProps {
    reservation: Reservation | null;
    isOpen: boolean;
    onClose: () => void;
  }
  
  const ReservationDetailsModal = ({
    reservation,
    isOpen,
    onClose,
  }: ReservationDetailsModalProps) => {
    if (!isOpen || !reservation) return null;
  
    return (
      <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Détails de la réservation</h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>
  
            <div className="modal-body">
              <div className="reservation-details">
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
                        loop={reservation.property.images.length > 1}
                      >
                        {reservation.property.images.map((image, index) => (
                          <SwiperSlide key={index}>
                            <div className="property-image-container" style={{ height: '300px', position: 'relative' }}>
                              <CustomImage
                                src={image}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                style={{ objectFit: 'cover' }}
                                alt={`${reservation.property.title} - Image ${index + 1}`}
                              />
                            </div>
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>
  
                    <h5 className="property-title mb-2">{reservation.property.title}</h5>
                    <p className="property-address small text-muted mb-3">
                      <i className="fas fa-map-marker-alt me-2"></i>
                      {reservation.property.addressDetail}
                    </p>
  
                    <div className="property-details">
                      <div className="row g-3">
                        <div className="col-sm-6">
                          <div className="detail-item">
                            <span className="label">Type de bien:</span>
                            <span className="value">{reservation.property.propertyType.title}</span>
                          </div>
                        </div>
                        <div className="col-sm-6">
                          <div className="detail-item">
                            <span className="label">Type d'offre:</span>
                            <span className="value">{reservation.property.listingType === 'rent' ? 'Location' : 'Vente'}</span>
                          </div>
                        </div>
                        {reservation.property.listingType === 'rent' && (
                          <div className="col-sm-6">
                            <div className="detail-item">
                              <span className="label">Prix de location:</span>
                              <span className="value">{reservation.property.rentalPrice.toLocaleString()} FCFA/mois</span>
                            </div>
                          </div>
                        )}
                        <div className="col-sm-6">
                          <div className="detail-item">
                            <span className="label">Superficie:</span>
                            <span className="value">{reservation.property.squareFootage} m²</span>
                          </div>
                        </div>
                        {reservation.property.propertyType.title !== "Terrain" && (
                          <>
                            <div className="col-sm-6">
                              <div className="detail-item">
                                <span className="label">Chambres:</span>
                                <span className="value">{reservation.property.bedrooms}</span>
                              </div>
                            </div>
                            <div className="col-sm-6">
                              <div className="detail-item">
                                <span className="label">Salles de bain:</span>
                                <span className="value">{reservation.property.bathrooms}</span>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
  
                {/* Section Réservation */}
                <div className="section-reservation mb-4">
                  <h6 className="section-title">Détails de la réservation</h6>
                  <div className="reservation-info p-3 border rounded">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Date de début:</span>
                          <span className="value">
                            {format(new Date(reservation.debut), "PPPp", { locale: fr })}
                          </span>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Date de fin:</span>
                          <span className="value">
                            {format(new Date(reservation.fin), "PPPp", { locale: fr })}
                          </span>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Prix total:</span>
                          <span className="value">{reservation.price.toLocaleString()} FCFA</span>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Statut:</span>
                          <span className={`pending-style ${statusColors[reservation.status]}`}>
                            {statusLabels[reservation.status]}
                          </span>
                        </div>
                      </div>
                      {reservation.description && (
                        <div className="col-12">
                          <div className="detail-item">
                            <span className="label">Description:</span>
                            <p className="value mb-0">{reservation.description}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
  
                {/* Section Client */}
                <div className="section-client">
                  <h6 className="section-title">Informations du client</h6>
                  <div className="client-info p-3 border rounded">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Nom complet:</span>
                          <span className="value">
                            {reservation.userInfo.firstName} {reservation.userInfo.lastName}
                          </span>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Téléphone:</span>
                          <span className="value">{reservation.userInfo.contact}</span>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="detail-item">
                          <span className="label">Email:</span>
                          <span className="value">{reservation.userInfo.email}</span>
                        </div>





                        </div>
                    <div className="col-md-6">
                      <div className="detail-item">
                        <span className="label">Type de compte:</span>
                        <span className="value">{reservation.userInfo.userType}</span>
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

        :global(.swiper-button-next),
        :global(.swiper-button-prev) {
          background: rgba(255, 255, 255, 0.9);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          color: #2d3436;
        }

        :global(.swiper-button-next:after),
        :global(.swiper-button-prev:after) {
          font-size: 14px;
        }

        :global(.swiper-pagination-bullet) {
          background: #fff;
          opacity: 0.7;
        }

        :global(.swiper-pagination-bullet-active) {
          opacity: 1;
          background: #eb6753;
        }
      `}</style>
    </div>
  );
};

export default ReservationDetailsModal;