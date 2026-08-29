"use client";

import { useEffect, useState } from 'react';
import { useApi } from '@/lib/api-client';
import { toast } from 'react-hot-toast';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import CustomImage from '@/components/common/CustomImage';
import { Visit } from '@/components/visits/VisitDetailsModal';
import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import 'swiper/css/autoplay';
import { Autoplay, Navigation, Pagination } from "swiper";
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'moment/locale/fr';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import EditVisitModal from '@/components/visits/EditVisitModal';
import VisitsCalendarView from './VisitsCalendarView';



const VIEW_MODES = {
  TIMELINE: 'timeline',
  LIST: 'list',
  CALENDAR: 'calendar',
} as const;

type ViewMode = typeof VIEW_MODES[keyof typeof VIEW_MODES];

const statusConfig = {
  new: { class: 'badge-primary', text: 'Nouvelle', icon: 'far fa-clock' , color: '#007bff'},
  confirmed: { class: 'badge-success', text: 'Confirmée', icon: 'far fa-check-circle' , color: '#28a745'},
  cancelled: { class: 'badge-danger', text: 'Annulée', icon: 'far fa-times-circle' , color: '#dc3545'},
  completed: { class: 'badge-info', text: 'Terminée', icon: 'far fa-flag-checkered' , color: '#17a2b8'},
};

const VisitsSection = () => {
  const api = useApi();
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>(VIEW_MODES.TIMELINE);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPropertyDetails, setShowPropertyDetails] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Visit | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedVisitForEdit, setSelectedVisitForEdit] = useState<Visit | null>(null);


  moment.locale('fr');
  const localizer = momentLocalizer(moment);


  const fetchVisits = async () => {
    try {
      setLoading(true);
      const response = await api.get<Visit[]>('/visites');
      setVisits(response);
    } catch (error) {
      console.error('Erreur lors du chargement des visites:', error);
      toast.error('Erreur lors du chargement des visites');
    } finally {
      setLoading(false);
    }
  };

  const handleEditVisit = async (id: string, data: { wishDate: string; description: string }) => {
    try {
      await api.put(`/visites/${id}`, data);
      await fetchVisits(); 
      toast.success('Visite modifiée avec succès');
    } catch (error) {
      console.error('Erreur lors de la modification:', error);
      toast.error('Erreur lors de la modification de la visite');
      throw error;
    }
  };

  const canEdit = (visit: Visit) => {
    return new Date(visit.wishDate) > new Date() && visit.status !== 'cancelled';
  };

  useEffect(() => {
    fetchVisits();
  }, []);

  const handleCancelVisit = async (visit: Visit) => {
    setSelectedVisit(visit);
    setShowDeleteModal(true);
  };

  const confirmCancellation = async () => {
    if (!selectedVisit) return;

    try {
      await api.delete(`/visites/${selectedVisit.id}`);
      await fetchVisits();
      toast.success('Visite annulée avec succès');
    } catch (error) {
      console.error('Erreur lors de l\'annulation:', error);
      toast.error('Erreur lors de l\'annulation de la visite');
    } finally {
      setShowDeleteModal(false);
      setSelectedVisit(null);
    }
  };

  const filterVisits = (type: 'upcoming' | 'past') => {
    const currentDate = new Date();
    return visits
      .filter(visit => {
        const visitDate = new Date(visit.wishDate);
        if (type === 'upcoming') {
          return visitDate >= currentDate && visit.status !== 'cancelled';
        } else {
          return visitDate < currentDate || visit.status === 'cancelled';
        }
      })
      .sort((a, b) => new Date(a.wishDate).getTime() - new Date(b.wishDate).getTime());
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border spinner-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  if (visits.length === 0) {
    return (
      <div className="empty-state text-center py-5">
        <div className="empty-icon mb-3">
          <i className="far fa-home"></i>
        </div>
        <h4 className="mb-2">Aucune visite programmée</h4>
        <p className="text-muted mb-4">
          Vous n'avez pas encore programmé de visite de propriété.
        </p>
        <Link href="/property-list" className="ud-btn btn-thm">
          Découvrir des propriétés
        </Link>
      </div>
    );
  }

  return (
    <div className="visits-section">
      {/* En-tête avec les contrôles */}
      <div className="visits-header mb-4">
        <div className="row align-items-center">
          <div className="col-md-6 mb-3 mb-md-0">
            <h4 className="mb-1">Mes Visites</h4>
            <p className="text-muted mb-0">
              {filterVisits(activeTab).length} visite{filterVisits(activeTab).length > 1 ? 's' : ''} {activeTab === 'upcoming' ? 'à venir' : 'passée'}
            </p>
          </div>
          <div className="col-md-6">
            <div className="controls d-flex gap-3 justify-content-md-end flex-wrap">
              {/* Sélection du mode de vue */}
              <div className="btn-group">
                {Object.entries(VIEW_MODES).map(([key, value]) => (
                  <button
                    key={key}
                    className={`btn ${viewMode === value ? 'btn-thm' : 'btn-light'}`}
                    onClick={() => setViewMode(value)}
                  >
                    <i className={`far fa-${
                      value === VIEW_MODES.TIMELINE ? 'stream' : 
                      value === VIEW_MODES.LIST ? 'list' :
                      'calendar'
                    }`}></i>
                  </button>
                ))}
              </div>

              {/* Filtres temporels */}
              <div className="btn-group">
                <button
                  className={`btn ${activeTab === 'upcoming' ? 'btn-thm' : 'btn-light'}`}
                  onClick={() => setActiveTab('upcoming')}
                >
                  À venir
                </button>
                <button
                  className={`btn ${activeTab === 'past' ? 'btn-thm' : 'btn-light'}`}
                  onClick={() => setActiveTab('past')}
                >
                  Passées
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vue Timeline */}
      {viewMode === VIEW_MODES.TIMELINE && (
        <div className="visits-timeline">
          {filterVisits(activeTab).map((visit, index) => (
            <div key={visit.id} className="timeline-item">
              <div className="timeline-badge">
                <i className={statusConfig[visit.status]?.icon}></i>
              </div>
              <div className="timeline-card card border-0 shadow-sm">
                <div className="row g-0">
                  <div className="col-md-4">
                    <div className="timeline-image" style={{ height: '240px', position: 'relative' }}>
                     
                      <CustomImage
                        src={visit.property.images[0]}
                        alt={visit.property.title}
                        fill
                        style={{ objectFit: 'cover',  }}
                      />
                      <div className="image-overlay">
                        <span className={`status-badge ${statusConfig[visit.status]?.class}`}>
                          {statusConfig[visit.status]?.text}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-8">
                    <div className="card-body">
                      <div className="visit-date mb-3">
                        <h6 className="text-muted mb-1">Date de visite</h6>
                        <div className="d-flex align-items-center gap-2">
                          <i className="far fa-calendar-alt text-primary"></i>
                          <strong>
                            {format(new Date(visit.wishDate), "EEEE d MMMM yyyy 'à' HH'h'mm", {
                              locale: fr
                            })}
                          </strong>
                        </div>
                      </div>

                      <h5 className="property-title mb-2">
                        <Link href={`/property//${visit.property.id}`} className="text-decoration-none">
                          {visit.property.title}
                        </Link>
                      </h5>

                      <div className="property-details mb-3">
                        <div className="d-flex align-items-center gap-2 text-muted">
                          <i className="far fa-map-marker-alt"></i>
                          <span>{visit.property.address.display_name}</span>
                        </div>
                        <div className="mt-2">
                          <span className="badge bg-light text-dark me-2">
                            {visit.property.propertyType.title}
                          </span>
                          <span className="badge bg-light text-dark">
                            {visit.property.listingType === 'rent' ? 'Location' : 'Vente'}
                          </span>
                        </div>
                      </div>

                      {visit.description && (
                        <div className="visit-note mb-3">
                          <h6 className="text-muted mb-1">Note</h6>
                          <p className="mb-0 small">{visit.description}</p>
                        </div>
                      )}

                    <div className="mt-3 d-flex gap-2">
                        {canEdit(visit) && (
                          <button
                            onClick={() => {
                              setSelectedVisitForEdit(visit);
                              setShowEditModal(true);
                            }}
                            className="btn btn-outline-primary btn-sm"
                          >
                            <i className="far fa-edit me-2"></i>
                            Modifier
                          </button>
                        )}
                        {visit.status === 'new' && activeTab === 'upcoming' && (
                          <button
                            onClick={() => handleCancelVisit(visit)}
                            className="btn btn-outline-danger btn-sm"
                          >
                            <i className="far fa-times-circle me-2"></i>
                            Annuler la visite
                          </button>
                        )}
                        <button 
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => {
                            setSelectedProperty(visit);
                            setShowPropertyDetails(true);
                          }}
                        >
                          <i className="far fa-eye me-2"></i>
                          Voir la propriété
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Vue Liste */}
      {viewMode === VIEW_MODES.LIST && (
        <div className="visits-list">
          <div className="row g-4">
            {filterVisits(activeTab).map((visit) => (
              <div key={visit.id} className="col-12">
                <div className="card border-0 shadow-sm">
                  <div className="row g-0">
                    {/* Image */}
                    <div className="col-md-4">
                      <div className="position-relative h-100">
                        
                        <CustomImage
                          src={visit.property.images[0]}
                          alt={visit.property.title}
                          fill
                          style={{ objectFit: 'cover',  }}
                        />
                        <div className="badge-overlay">
                          <span className={`status-badge ${statusConfig[visit.status]?.class}`}>
                            <i className={`${statusConfig[visit.status]?.icon} me-1`}></i>
                            {statusConfig[visit.status]?.text}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Contenu */}
                    <div className="col-md-8">
                      <div className="card-body">
                        <div className="d-flex flex-column h-100">
                          <h5 className="card-title mb-2">
                            <Link href={`/property//${visit.property.id}`} className="text-decoration-none">
                              {visit.property.title}
                            </Link>
                          </h5>

                          <p className="text-muted small mb-3">
                            <i className="far fa-map-marker-alt me-1"></i>
                            {visit.property.address.display_name}
                          </p>

                          <div className="visit-info mb-3">
                            <div className="row g-3">
                              <div className="col-auto">
                                <div className="info-item">
                                  <small className="text-muted d-block">Date de visite</small>
                                  <strong>
                                    {format(new Date(visit.wishDate), "d MMM yyyy 'à' HH'h'mm", {
                                      locale: fr
                                    })}
                                  </strong>
                                </div>
                              </div>
                              <div className="col-auto">
                                <div className="info-item">
                                  <small className="text-muted d-block">Type de bien</small>
                                  <span>{visit.property.propertyType.title}</span>
                                </div>
                              </div>
                              <div className="col-auto">
                                <div className="info-item">
                                  <small className="text-muted d-block">Prix</small>
                                  <span>
                                    {visit.property.listingType === 'rent'
                                      ? `${visit.property.rentalPrice?.toLocaleString()} FCFA/mois`
                                      : `${visit.property.price?.toLocaleString()} FCFA`}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {visit.description && (
                            <div className="mb-3">
                              <small className="text-muted d-block mb-1">Note</small>
                              <p className="mb-0 small">{visit.description}</p>
                            </div>
                          )}

                        <div className="mt-auto">
                            <div className="d-flex gap-2">
                              {canEdit(visit) && (
                                <button
                                  onClick={() => {
                                    setSelectedVisitForEdit(visit);
                                    setShowEditModal(true);
                                  }}
                                  className="btn btn-outline-primary btn-sm"
                                >
                                  <i className="far fa-edit me-2"></i>
                                  Modifier
                                </button>
                              )}
                              {visit.status === 'new' && activeTab === 'upcoming' && (
                                <button
                                  onClick={() => handleCancelVisit(visit)}
                                  className="btn btn-outline-danger btn-sm"
                                >
                                  Annuler
                                </button>
                              )}
                              <Link 
                                href={`/property//${visit.property.id}`}
                                className="btn btn-outline-primary btn-sm"
                              >
                                Voir le bien
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Vue Calendrier */}
{viewMode === VIEW_MODES.CALENDAR && (
  <div className="card shadow-sm">
    <div className="card-body p-0">
      <VisitsCalendarView 
        visits={filterVisits(activeTab)}
        setSelectedProperty={setSelectedProperty}
        setShowPropertyDetails={setShowPropertyDetails}
      />
    </div>

    {/* <style jsx>{`
      .visits-calendar {
        height: 700px;
        padding: 20px;
        background: white;
        border-radius: 8px;
      }

      .event-new {
        background-color: ${statusConfig.new.color} !important;
        border-color: ${statusConfig.new.color} !important;
      }

      .event-confirmed {
        background-color: ${statusConfig.confirmed.color} !important;
        border-color: ${statusConfig.confirmed.color} !important;
      }

      .event-cancelled {
        background-color: ${statusConfig.cancelled.color} !important;
        border-color: ${statusConfig.cancelled.color} !important;
      }

      .event-completed {
        background-color: ${statusConfig.completed.color} !important;
        border-color: ${statusConfig.completed.color} !important;
      }

      :global(.rbc-event) {
        padding: 2px 5px;
        border-radius: 3px;
        color: white;
      }

      :global(.rbc-today) {
        background-color: #f8f9fa;
      }

      :global(.rbc-toolbar button) {
        color: #495057;
      }

      :global(.rbc-toolbar button.rbc-active) {
        background-color: #eb6753;
        color: white;
      }

      @media (max-width: 768px) {
        .visits-calendar {
          height: 500px;
          padding: 10px;
        }
      }
    `}</style> */}
  </div>
)}

      {/* Modal de confirmation de suppression */}
    <DeleteConfirmationModal
      isOpen={showDeleteModal}
      onClose={() => {
        setShowDeleteModal(false);
        setSelectedVisit(null);
      }}
      onConfirm={confirmCancellation}
    />

    <PropertyDetailsModal
      visit={selectedProperty}
      isOpen={showPropertyDetails}
      onClose={() => {
        setShowPropertyDetails(false);
        setSelectedProperty(null);
      }}
      onCancel={handleCancelVisit} 
    />

      <EditVisitModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedVisitForEdit(null);
        }}
        visit={selectedVisitForEdit}
        onSubmit={handleEditVisit}
      />

      <style jsx>{`
        /* Styles généraux */
        .visits-section {
          position: relative;
        }

        .empty-state .empty-icon {
          font-size: 3rem;
          color: #ddd;
        }

        /* Style des contrôles */
        .controls .btn-group .btn {
          padding: 0.5rem 1rem;
        }

        /* Styles Timeline */
        .visits-timeline {
          position: relative;
          padding-left: 3rem;
        }

        .timeline-item {
          position: relative;
          margin-bottom: 2rem;
          padding-left: 1rem;
        }

        .timeline-item:before {
          content: '';
          position: absolute;
          left: -2px;
          top: 0;
          bottom: -2rem;
          width: 2px;
          background-color: #e9ecef;
        }

        .timeline-item:last-child:before {
          display: none;
        }

        .timeline-badge {
          position: absolute;
          left: -3.5rem;
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          background: #fff;
          border: 2px solid #eb6753;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #eb6753;
          z-index: 1;
        }

        /* Styles des badges et statuts */
        .status-badge {
          padding: 0.35em 0.8em;
          font-size: 0.875em;
          border-radius: 50px;
          font-weight: 500;
        }

        .badge-primary {
          background-color: #e3f2fd;
          color: #2196f3;
        }

        .badge-success {
          background-color: #e8f5e9;
          color: #4caf50;
        }

        .badge-danger {
          background-color: #ffebee;
          color: #f44336;
        }

        .badge-info {
          background-color: #e3f2fd;
          color: #03a9f4;
        }

        /* Style des cartes */
        .timeline-card {
          transition: transform 0.3s ease;
        }

       

        .image-overlay {
          position: absolute;
          top: 1rem;
          right: 1rem;
          z-index: 1;
        }

        /* Style de la vue liste */
        .info-item {
          padding: 0.5rem 1rem;
          background: #f8f9fa;
          border-radius: 6px;
          height: 100%;
        }

        .info-item small {
          font-size: 0.75rem;
        }

        .info-item strong,
        .info-item span {
          font-size: 0.875rem;
        }

        /* Style des boutons */
        .btn-thm {
          background-color: #eb6753;
          border-color: #eb6753;
          color: white;
        }

      

        /* Responsive */
        @media (max-width: 768px) {
          .visits-timeline {
            padding-left: 2rem;
          }

          .timeline-badge {
            left: -2.5rem;
            width: 2rem;
            height: 2rem;
            font-size: 0.875rem;
          }

          .timeline-image {
            height: 200px !important;
          }

          .info-item {
            padding: 0.5rem;
          }
        }

        .visits-calendar {
          height: 700px;
          padding: 20px;
          background: white;
          border-radius: 8px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }

        .event-new {
          background-color: #2196f3 !important;
          border-color: #2196f3 !important;
        }

        .event-confirmed {
          background-color: #4caf50 !important;
          border-color: #4caf50 !important;
        }

        .event-cancelled {
          background-color: #f44336 !important;
          border-color: #f44336 !important;
        }

        .event-completed {
          background-color: #9e9e9e !important;
          border-color: #9e9e9e !important;
        }
      `}</style>
    </div>
  );
};

export default VisitsSection;



// Modal de confirmation d'annulation
const DeleteConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header border-0">
            <h5 className="modal-title">Confirmer l'annulation</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body py-4 text-center">
            <div className="warning-icon mb-3">
              <i className="fas fa-exclamation-triangle text-warning"></i>
            </div>
            <p className="mb-0">Êtes-vous sûr de vouloir annuler cette visite ?</p>
            <p className="text-muted small">Cette action ne peut pas être annulée.</p>
          </div>
          <div className="modal-footer border-0">
            <button type="button" className="btn btn-light" onClick={onClose}>
              <i className="far fa-times me-2"></i>
              Non, annuler
            </button>
            <button type="button" className="ud-btn btn-thm" onClick={onConfirm}>
              <i className="far fa-check me-2"></i>
              Oui, confirmer
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .modal {
          z-index: 1050;
        }
        
        .warning-icon {
          font-size: 3rem;
        }

        .modal-content {
          border: none;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .modal-header {
          padding: 1.5rem 1.5rem 0.75rem;
        }

        .modal-body {
          padding: 1.5rem;
        }

        .modal-footer {
          padding: 0.75rem 1.5rem 1.5rem;
        }

        .btn-thm {
          background-color: #eb6753;
          border-color: #eb6753;
          color: white;
          min-width: 120px;
        }

      

        .btn-light {
          min-width: 120px;
        }
      `}</style>
    </div>
  );
};







const PropertyDetailsModal = ({ visit, isOpen, onClose,  onCancel}: { 
  visit: Visit | null; 
  isOpen: boolean; 
  onClose: () => void; 
  onCancel: (visit: Visit) => void; 
}) => {
  if (!isOpen || !visit) return null;

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header border-0">
            <h5 className="modal-title">Détails de la visite</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body p-0">
            {/* Carrousel d'images */}
            <div className="property-images mb-4">
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000 }}
                className="property-swiper"
              >
                {visit.property.images.map((image, index) => (
                  <SwiperSlide key={index}>
                    <div style={{ height: '300px', position: 'relative' }}>
                      <CustomImage
                        src={image}
                        alt={`${visit.property.title} - Image ${index + 1}`}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="p-4">
              {/* Info de la visite */}
              <div className="visit-info mb-4">
                <div className={`status-badge ${statusConfig[visit.status]?.class} mb-3`}>
                  <i className={`${statusConfig[visit.status]?.icon} me-2`}></i>
                  {statusConfig[visit.status]?.text}
                </div>
                <h4>{visit.property.title}</h4>
                <div className="text-muted mb-3">
                  <i className="far fa-map-marker-alt me-2"></i>
                  {visit.property.address.display_name}
                </div>
                <div className="date-info">
                  <h6>Date de visite</h6>
                  <p className="mb-0">
                    {format(new Date(visit.wishDate), "EEEE d MMMM yyyy 'à' HH'h'mm", {
                      locale: fr
                    })}
                  </p>
                </div>
              </div>

              {/* Détails de la propriété */}
              <div className="property-details">
                <h6>Détails de la propriété</h6>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <div className="detail-item">
                      <small>Type de bien</small>
                      <p className="mb-0">{visit.property.propertyType.title}</p>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="detail-item">
                      <small>Type d'offre</small>
                      <p className="mb-0">{visit.property.listingType === 'rent' ? 'Location' : 'Vente'}</p>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="detail-item">
                      <small>Prix</small>
                      <p className="mb-0">
                        {visit.property.listingType === 'rent'
                          ? `${visit.property.rentalPrice?.toLocaleString()} FCFA/mois`
                          : `${visit.property.price?.toLocaleString()} FCFA`}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-footer border-0">
            {visit.status === 'new' && (
              <button
                className="btn btn-outline-danger"
                onClick={() => {
                  onClose();
                  onCancel(visit);
                }}
              >
                Annuler la visite
              </button>
            )}
            <Link 
              href={`/property//${visit.property.id}`}
              className="btn btn-primary"
              onClick={onClose}
            >
              Voir la propriété
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .property-swiper {
          height: 300px;
        }
        
        .detail-item {
          background: #f8f9fa;
          padding: 1rem;
          border-radius: 8px;
          height: 100%;
        }

        .detail-item small {
          color: #6c757d;
          display: block;
          margin-bottom: 0.25rem;
        }
      `}</style>
    </div>
  );
};