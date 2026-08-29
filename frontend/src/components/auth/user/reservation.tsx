// components/ReservationView/index.tsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import  Calendar  from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
// import frLocale from '@fullcalendar/core/locales/fr';
import { format, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';
import { toast } from 'react-hot-toast';
import CustomImage from '@/components/common/CustomImage';
import { useApi } from '@/lib/api-client';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './styles.module.css';
import DeleteConfirmationModal from '@/components/ReservationView/DeleteConfirmationModal';
import { Sheet } from 'react-modal-sheet';
// Types
interface Address {
  display_name: string;
  city: string;
}

interface Property {
  id: string;
  title: string;
  images: string[];
  address: Address;
  bedrooms: number;
  bathrooms: number;
  squareFootage: number;
}

interface Reservation {
  id: string;
  debut: string;
  fin: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  price: number;
  property: Property;
  description?: string;
}

// Composants utilitaires
const StatusBadge: React.FC<{ status: Reservation['status'] }> = ({ status }) => {
  const statusConfig = {
    pending: { color: 'warning', text: 'En attente', icon: 'clock' },
    confirmed: { color: 'success', text: 'Confirmée', icon: 'check-circle' },
    cancelled: { color: 'danger', text: 'Annulée', icon: 'x-circle' },
    completed: { color: 'info', text: 'Terminée', icon: 'flag' }
  };

  const config = statusConfig[status];

  return (
    <span className={`badge bg-${config?.color} d-flex align-items-center gap-2 py-2 px-3 rounded-pill`}>
      <i className={`fas fa-${config?.icon}`}></i>
      {config?.text}
    </span>
  );
};

// Composant de filtres
const FilterBar: React.FC<{ onFilterChange: (filters: any) => void }> = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    dateRange: { start: '', end: '' }
  });

  const handleFilterChange = (newFilters: any) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  return (
    <div className={`card shadow-sm mb-4 ${styles.filterCard}`}>
      <div className="card-body">
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="fas fa-search text-muted"></i>
              </span>
              <input
                type="search"
                className="form-control border-start-0"
                placeholder="Rechercher une propriété..."
                value={filters.search}
                onChange={e => handleFilterChange({ search: e.target.value })}
              />
            </div>
          </div>
          <div className="col-12 col-md-3">
            <select
              className="form-select"
              value={filters.status}
              onChange={e => handleFilterChange({ status: e.target.value })}
            >
              <option value="all">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="confirmed">Confirmée</option>
              <option value="cancelled">Annulée</option>
            </select>
          </div>
          <div className="col-12 col-md-5">
            <div className="row g-2">
              <div className="col">
                <input
                  type="date"
                  className="form-control"
                  placeholder="Date début"
                  value={filters.dateRange.start}
                  onChange={e => handleFilterChange({
                    dateRange: { ...filters.dateRange, start: e.target.value }
                  })}
                />
              </div>
              <div className="col">
                <input
                  type="date"
                  className="form-control"
                  placeholder="Date fin"
                  value={filters.dateRange.end}
                  onChange={e => handleFilterChange({
                    dateRange: { ...filters.dateRange, end: e.target.value }
                  })}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Composant de statistiques
// const StatisticsBar: React.FC<{ reservations: Reservation[] }> = ({ reservations }) => {
//   const stats = {
//     total: reservations.length,
//     confirmed: reservations.filter(r => r.status === 'confirmed').length,
//     pending: reservations.filter(r => r.status === 'pending').length,
//     totalAmount: reservations.reduce((sum, r) => sum + r.price, 0)
//   };

//   return (
//     <div className="row g-4 mb-4">
//       <div className="col-12 col-sm-6 col-lg-3">
//         <div className={`card border-0 ${styles.statCard}`}>
//           <div className="card-body">
//             <div className="d-flex align-items-center">
//               <div className={`${styles.statIcon} bg-primary bg-opacity-10 text-primary`}>
//                 <i className="fas fa-calendar-check"></i>
//               </div>
//               <div className="ms-3">
//                 <h6 className="text-muted mb-0">Total Réservations</h6>
//                 <h3 className="mb-0">{stats.total}</h3>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// Composant PropertyCard
const PropertyCard: React.FC<{
  reservation: Reservation;
  onViewDetails: (res: Reservation) => void;
  onCancel: (id: string) => void;
}> = ({ reservation, onViewDetails, onCancel }) => {
  const duration = differenceInDays(new Date(reservation.fin), new Date(reservation.debut));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className={`card border-0 h-100 ${styles.propertyCard}`}
    >
      <div className="position-relative" style={{ height: '240px' }}>
        <CustomImage
          src={reservation.property.images[0]}
          alt={reservation.property.title}
          fill
          style={{ objectFit: 'cover' }}
          className="rounded-top"
        />
        <div className="position-absolute top-0 end-0 m-3">
          <StatusBadge status={reservation.status} />
        </div>
      </div>

      <div className="card-body d-flex flex-column">
        <h5 className="card-title mb-2">{reservation.property.title}</h5>
        <p className="text-muted small mb-3">
          <i className="fas fa-map-marker-alt me-2"></i>
          {reservation.property.address.display_name}
        </p>

        <div className="row g-3 mb-3">
          <div className="col-12">
            <div className={styles.durationBar}>
              <div className="d-flex justify-content-between mb-2">
                <small className="text-muted">
                  {format(new Date(reservation.debut), 'dd MMM', { locale: fr })}
                </small>
                <small className="text-muted">
                  {format(new Date(reservation.fin), 'dd MMM', { locale: fr })}
                </small>
              </div>
              <div className={styles.progressBar}>
                <div 
                  className={styles.progress} 
                  style={{ width: '100%', backgroundColor: getStatusColor(reservation.status) }}
                ></div>
              </div>
              <small className="text-muted d-block text-center mt-1">
                {duration} {duration > 1 ? 'jours' : 'jour'}
              </small>
            </div>
          </div>
        </div>

        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-end">
            <div>
              <small className="text-muted d-block">Prix total</small>
              <span className="h5 mb-0 text-primary">
                {new Intl.NumberFormat('fr-FR').format(reservation.price)} FCFA
              </span>
            </div>
            <div className="d-flex gap-2">
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => onViewDetails(reservation)}
              >
                <i className="fas fa-eye me-2"></i>
                Détails
              </button>
              {reservation.status === 'pending' && (
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => onCancel(reservation.id)}
                >
                  <i className="fas fa-times"></i>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Composant ReservationModal
const ReservationModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  reservation: Reservation | null;
  onCancel: (id: string) => void;
}> = ({ isOpen, onClose, reservation, onCancel }) => {
  if (!reservation) return null;

  const duration = differenceInDays(new Date(reservation.fin), new Date(reservation.debut));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={styles.modalBackdrop}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className={`${styles.modalContent} modal-dialog modal-lg modal-dialog-centered`}
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-content border-0">
              <div className="row g-0">
                <div className="col-lg-6">
                  <div className="position-relative" style={{ height: '100%', minHeight: '400px' }}>
                    <CustomImage
                      src={reservation.property.images[0]}
                      alt={reservation.property.title}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                    <button
                      className={`btn-close ${styles.modalClose}`}
                      onClick={onClose}
                    ></button>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="p-4">
                    <div className="d-flex justify-content-between align-items-start mb-4">
                      <div>
                        <h4 className="mb-2">{reservation.property.title}</h4>
                        <p className="text-muted mb-0">
                          <i className="fas fa-map-marker-alt me-2"></i>
                          {reservation.property.address.display_name}
                        </p>
                      </div>
                      <StatusBadge status={reservation.status} />
                    </div>

                    <div className="card bg-light border-0 mb-4">
                      <div className="card-body">
                        <h6 className="text-muted mb-3">Durée du séjour</h6>
                        <div className={styles.durationBar}>
                          <div className="d-flex justify-content-between mb-2">
                            <div>
                              <small className="text-muted d-block">Arrivée</small>
                              <strong>
                                {format(new Date(reservation.debut), 'dd MMM yyyy', { locale: fr })}
                              </strong>
                            </div>
                            <div className="text-end">
                              <small className="text-muted d-block">Départ</small>
                              <strong>
                                {format(new Date(reservation.fin), 'dd MMM yyyy', { locale: fr })}
                              </strong>
                            </div>
                          </div>
                          <div className={styles.progressBar}>
                            <div 
                              className={styles.progress} 
                              style={{ width: '100%', backgroundColor: getStatusColor(reservation.status) }}
                            ></div>
                          </div>
                          <div className="text-center mt-2">
                            <span className="badge bg-primary rounded-pill px-3">
                              {duration} {duration > 1 ? 'jours' : 'jour'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="row g-4 mb-4">
                      <div className="col-6">
                        <div className="d-flex align-items-center">
                          <div className={styles.featureIcon}>
                            <i className="fas fa-bed"></i>
                          </div>
                          <div>
                            <small className="text-muted d-block">Chambres</small>
                            <strong>{reservation.property.bedrooms}</strong>
                          </div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="d-flex align-items-center">
                          <div className={styles.featureIcon}>
                            <i className="fas fa-bath"></i>
                          </div>
                          <div>
                            <small className="text-muted d-block">Salles de bain</small>
                            <strong>{reservation.property.bathrooms}</strong>
                          </div>
                        </div>
                      </div>






























                      <div className="col-6">
                        <div className="d-flex align-items-center">
                          <div className={styles.featureIcon}>
                            <i className="fas fa-ruler-combined"></i>
                          </div>
                          <div>
                            <small className="text-muted d-block">Surface</small>
                            <strong>{reservation.property.squareFootage} m²</strong>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="price-card card mb-4">
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <small className="text-muted d-block mb-1">Prix total</small>
                            <h3 className="text-primary mb-0">
                              {new Intl.NumberFormat('fr-FR').format(reservation.price)} FCFA
                            </h3>
                          </div>
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => {
                              onCancel(reservation.id);
                              onClose();
                            }}
                          >
                            <i className="fas fa-times-circle me-2"></i>
                            Annuler la réservation
                          </button>
                        </div>
                      </div>

                      <style jsx>{`
                        .price-card {
                          border: 1px solid #e9ecef;
                          border-radius: 8px;
                          background-color: white;
                        }

                        .price-card .text-primary {
                          color: #eb6753 !important;
                        }

                        .price-card .btn-outline-danger {
                          border-color: #eb6753;
                          color: #eb6753;
                          transition: all 0.3s ease;
                        }

                        .price-card .btn-outline-danger:hover {
                          background-color: #eb6753;
                          color: white;
                        }

                        .text-muted {
                          color: #6c757d !important;
                        }
                      `}</style>
                    </div>

                    {reservation.description && (
                      <div className="mb-4">
                        <h6 className="text-muted mb-3">Description</h6>
                        <p className="mb-0">{reservation.description}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Composant principal
const ReservationView = () => {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    dateRange: { start: '', end: '' }
  });

  const api = useApi();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleCancelReservation = async (id: string) => {
    setSelectedDeleteId(id);
    setShowDeleteModal(true);
  };

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const response = await api.get<Reservation[]>('/reservations');
      setReservations(response);
    } catch (error) {
      toast.error('Erreur lors du chargement des réservations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  // const handleCancelReservation = async (id: string) => {
  //   if (!confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) return;
    
  //   try {
  //     await api.delete(`/reservations/${id}`);
  //     await fetchReservations();
  //     toast.success('Réservation annulée avec succès');
  //   } catch (error) {
  //     toast.error('Erreur lors de l\'annulation');
  //   }
  // };

  const confirmDelete = async () => {
    if (!selectedDeleteId) return;
    
    try {
      setDeleteLoading(true);
      await api.delete(`/reservations/${selectedDeleteId}`);
      await fetchReservations();
      toast.success('Réservation annulée avec succès');
      setShowDeleteModal(false);
    } catch (error) {
      toast.error('Erreur lors de l\'annulation');
    } finally {
      setDeleteLoading(false);
      setSelectedDeleteId(null);
    }
  };

  

  const filteredReservations = useMemo(() => {
    return reservations.filter(reservation => {
      // Filtre par recherche
      const searchMatch = !filters.search || 
        reservation.property.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        reservation.property.address.display_name.toLowerCase().includes(filters.search.toLowerCase());

      // Filtre par statut
      const statusMatch = filters.status === 'all' || reservation.status === filters.status;

      // Filtre par dates
      const dateMatch = !filters.dateRange.start || !filters.dateRange.end ||
        (new Date(reservation.debut) >= new Date(filters.dateRange.start) &&
         new Date(reservation.fin) <= new Date(filters.dateRange.end));

      return searchMatch && statusMatch && dateMatch;
    });
  }, [reservations, filters]);

  const ListView = () => (
    <div className="row g-4">
      {filteredReservations.map((reservation) => (
        <div key={reservation.id} className="col-12 col-md-6 col-lg-4">
          <PropertyCard
            reservation={reservation}
            onViewDetails={(res) => {
              setSelectedReservation(res);
              setDetailModalOpen(true);
            }}
            onCancel={handleCancelReservation}
          />
        </div>
      ))}
    </div>
  );

//   import React, { useState, useEffect } from 'react';
// import Calendar from '@fullcalendar/react';
// import dayGridPlugin from '@fullcalendar/daygrid';
// import interactionPlugin from '@fullcalendar/interaction';
// import timeGridPlugin from '@fullcalendar/timegrid';
// import listPlugin from '@fullcalendar/list';
// import Sheet from 'react-modal-sheet';
// import { format } from 'date-fns';
// import { fr } from 'date-fns/locale';

interface CalendarViewProps {
  reservations: Reservation[];
  setSelectedReservation: (reservation: Reservation) => void;
  setDetailModalOpen: (open: boolean) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ 
  reservations, 
  setSelectedReservation, 
  setDetailModalOpen 
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const renderEventContent = (eventInfo: any) => {
    return (
      <div className="event-content p-1">
        <div className="fw-bold mb-1">{eventInfo.event.title}</div>
        <div className="small text-truncate">
          <i className="fas fa-map-marker-alt me-1"></i>
          {eventInfo.event.extendedProps.address}
        </div>
        <div className="small">
          <i className="fas fa-money-bill me-1"></i>
          {eventInfo.event.extendedProps.price} FCFA
        </div>
        <div className="mt-1">
          <span className={`badge bg-${getStatusBadgeColor(eventInfo.event.extendedProps.status)}`}>
            {getStatusText(eventInfo.event.extendedProps.status)}
          </span>
        </div>
      </div>
    );
  };

  const events = reservations.map(reservation => ({
    id: reservation.id,
    title: reservation.property.title,
    start: reservation.debut,
    end: reservation.fin,
    backgroundColor: getStatusColor(reservation.status),
    borderColor: getStatusColor(reservation.status),
    textColor: '#FFF',
    extendedProps: {
      reservation,
      status: reservation.status,
      address: reservation.property.address.display_name,
      price: new Intl.NumberFormat('fr-FR').format(reservation.price)
    }
  }));

  const calendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin],
    initialView: "dayGridMonth",
    events,
    headerToolbar: isMobile ? {
      left: 'prev,next',
      center: 'title',
      right: 'dayGridMonth,listWeek'
    } : {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,dayGridWeek,listWeek'
    },
    views: {
      dayGridMonth: {
        dayMaxEvents: isMobile ? 1 : 2,
        eventContent: renderEventContent
      },
      timeGridWeek: {
        eventContent: renderEventContent
      },
      dayGridWeek: {
        eventContent: renderEventContent
      }
    },
    height: isMobile ? "500px" : "700px",
    eventClick: (info) => {
      setSelectedReservation(info.event.extendedProps.reservation);
      setDetailModalOpen(true);
      if (isMobile) {
        setIsModalOpen(false);
      }
    },
    slotMinTime: "06:00:00",
    slotMaxTime: "22:00:00",
    weekends: true,
    editable: false,
    selectable: true,
    selectMirror: true,
    dayMaxEvents: true,
    nowIndicator: true,
    businessHours: {
      daysOfWeek: [1, 2, 3, 4, 5, 6],
      startTime: '08:00',
      endTime: '18:00',
    },
    locale: 'fr'
  };

  const commonStyles = `
    .fc {
      font-family: var(--bs-body-font-family);
    }

    .fc .fc-toolbar-title {
      font-size: 1.2rem;
      font-weight: 600;
    }

    .fc .fc-button-primary {
      background-color: #eb6753;
      border-color: #eb6753;
    }

    .fc .fc-button-primary:hover {
      background-color: #d95a47;
      border-color: #d95a47;
    }

    .fc .fc-button-primary:not(:disabled).fc-button-active,
    .fc .fc-button-primary:not(:disabled):active {
      background-color: #c4503f;
      border-color: #c4503f;
    }

    .fc-theme-standard td {
      border-color: #e9ecef;
    }

    .fc-event {
      border-radius: 4px;
      padding: 2px;
      margin: 1px;
      border: none;
    }

    .event-content {
      overflow: hidden;
    }

    .fc-list-event-title {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .fc th {
      padding: 8px;
      font-weight: 600;
      text-transform: capitalize;
    }

    .fc-theme-standard .fc-popover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      border: none;
    }
  `;

  const mobileStyles = `
    @media (max-width: 768px) {
      .fc .fc-toolbar {
        flex-direction: column;
        gap: 0.5rem;
      }

      .fc .fc-toolbar-title {
        font-size: 1rem;
      }

      .fc .fc-header-toolbar {
        margin-bottom: 0.5rem !important;
        padding: 0.5rem;
      }

      .fc .fc-button {
        padding: 0.2rem 0.5rem;
        font-size: 0.8rem;
      }

      .fc .fc-daygrid-day-number {
        font-size: 0.8rem;
        padding: 3px 6px;
      }

      .event-content {
        font-size: 0.7rem;
      }
    }
  `;

  if (isMobile) {
    return (
      <>
        <button 
          className="btn btn-primary w-100 mb-3"
          onClick={() => setIsModalOpen(true)}
        >
          <i className="fas fa-calendar-alt me-2"></i>
          Voir le calendrier
        </button>

        <Sheet
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          snapPoints={[0.9]}
          initialSnap={0}
        >
          <Sheet.Container>
            <Sheet.Header>
              <div className="px-4 py-3">
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0">Calendrier des réservations</h6>
                  <button 
                    className="btn-close"
                    onClick={() => setIsModalOpen(false)}
                  />
                </div>
                <div className="sheet-indicator mx-auto mt-2" />
              </div>
            </Sheet.Header>
            <Sheet.Content>
              <div className="px-4 calendar-mobile-container">
                <Calendar {...calendarOptions} />
              </div>
            </Sheet.Content>
          </Sheet.Container>
          <Sheet.Backdrop onTap={() => setIsModalOpen(false)} />
        </Sheet>

        <style jsx global>{`
          ${commonStyles}
          ${mobileStyles}
          
          .calendar-mobile-container {
            height: calc(90vh - 80px);
            overflow-y: auto;
            padding-bottom: 20px;
          }

          .sheet-indicator {
            width: 40px;
            height: 4px;
            background: #e0e0e0;
            border-radius: 2px;
            margin: 8px auto;
          }
        `}</style>
      </>
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body p-2 p-sm-3 p-md-4">
        <Calendar {...calendarOptions} />
      </div>
      <style jsx global>{`
        ${commonStyles}
      `}</style>
    </div>
  );
};




  
  function getStatusBadgeColor(status: string) {
    const colors = {
      pending: 'warning',
      confirmed: 'success',
      cancelled: 'danger',
      completed: 'info'
    };
    return colors[status] || 'secondary';
  }
  
  function getStatusText(status: string) {
    const texts = {
      pending: 'En attente',
      confirmed: 'Confirmée',
      cancelled: 'Annulée',
      completed: 'Terminée'
    };
    return texts[status] || status;
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.reservationContainer}>
      <div className="container-fluid px-4 py-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <h2 className="h3 mb-0">Mes Réservations</h2>
            <p className="text-muted mb-0">{filteredReservations.length} réservation(s)</p>
          </div>
          <div className="btn-group shadow-sm">
            <button
              className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setViewMode('list')}
            >
              <i className="fas fa-th-large me-2"></i>
              Grille
            </button>
            <button
              className={`btn ${viewMode === 'calendar' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setViewMode('calendar')}
            >
              <i className="fas fa-calendar-alt me-2"></i>
              Calendrier
            </button>
          </div>
        </div>

        <FilterBar onFilterChange={setFilters} />
        {/* <StatisticsBar reservations={filteredReservations} /> */}

        {viewMode === 'list' ? <ListView /> : <CalendarView 
          reservations={reservations}
          setSelectedReservation={setSelectedReservation}
          setDetailModalOpen={setDetailModalOpen}
        />}

        <ReservationModal
          isOpen={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          reservation={selectedReservation}
          onCancel={handleCancelReservation}
        />

      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedDeleteId(null);
        }}
        onConfirm={confirmDelete}
        loading={deleteLoading}
      />
      </div>
    </div>
  );
};

function getStatusColor(status: Reservation['status']) {
  const colors = {
    pending: '#ffc107',
    confirmed: '#198754',
    cancelled: '#dc3545',
    completed: '#0dcaf0'
  };
  return colors[status] || '#6c757d';
}

export default ReservationView;