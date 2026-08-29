"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import DashboardHeader from "@/components/common/DashboardHeader";
import MobileMenu from "@/components/common/mobile-menu";
import DboardMobileNavigation from "@/components/property/dashboard/DboardMobileNavigation";
import SidebarDashboard from "@/components/property/dashboard/SidebarDashboard";
import Footer from "@/components/property/dashboard/Footer";
import { useApi } from "@/lib/api-client";
import { toast } from "react-hot-toast";
import Pagination from "@/components/property/Pagination";
import ReservationsTable, { Reservation } from "@/components/property/dashboard/dashboard-my-reservations/ReservationsTable";
import ReservationsCalendar from "@/components/property/dashboard/dashboard-my-reservations/ReservationsCalendar";
import ReservationDetailsModal from "@/components/property/dashboard/dashboard-my-reservations/ReservationDetailsModal";

const statusOptions = [
  { value: 'all', label: 'Tous les statuts' },
  { value: 'available', label: 'Disponible' },
  { value: 'occupied', label: 'Occupée' },
  { value: 'cancelled', label: 'Annulée' },
  { value: 'completed', label: 'Terminée' },
];

const DashboardMyReservations = () => {
  const api = useApi();
  const [viewMode, setViewMode] = useState<'table' | 'calendar'>('table');
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [reservationToDelete, setReservationToDelete] = useState<string | null>(null);

  const initialFetchDone = useRef(false);
  const debounceTimer = useRef<NodeJS.Timeout>();

  const fetchReservations = useCallback(async (page = 1) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.get('/reservations', {
        params: {
          page,
          status: selectedStatus !== 'all' ? selectedStatus : undefined,
        }
      });

      if (Array.isArray(response)) {
        setReservations(response);
        setTotalPages(Math.ceil(response.length / 10));
      }
    } catch (error) {
      console.error("Erreur lors du chargement des réservations:", error);
      setError("Une erreur est survenue lors du chargement des réservations");
      toast.error("Erreur lors du chargement des réservations");
    } finally {
      setIsLoading(false);
    }
  }, [api, selectedStatus]);

  useEffect(() => {
    if (!initialFetchDone.current) {
      initialFetchDone.current = true;
      fetchReservations();
    }

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [fetchReservations]);

  const handleStatusChange = (status: string) => {
    setSelectedStatus(status);
    setCurrentPage(1);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      fetchReservations(1);
    }, 300);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchReservations(page);
  };

  const handleDelete = async (id: string) => {
    setReservationToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!reservationToDelete) return;

    try {
      await api.delete(`/reservations/${reservationToDelete}`);
      toast.success("Réservation supprimée avec succès");
      fetchReservations(currentPage);
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      toast.error("Erreur lors de la suppression");
    } finally {
      setShowDeleteModal(false);
      setReservationToDelete(null);
    }
  };

  const handleShowDetails = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setShowDetailsModal(true);
  };

  return (
    <>
      <DashboardHeader />
      <MobileMenu />

      <div className="dashboard_content_wrapper">
        <div className="dashboard dashboard_wrapper pr30 pr0-xl">
          <SidebarDashboard />

          <div className="dashboard__main pl0-md">
            <div className="dashboard__content bgc-f7">
              <div className="row pb40">
                <div className="col-lg-12">
                  <DboardMobileNavigation />
                </div>
              </div>

              <div className="row align-items-center pb40">
                <div className="col-lg-6">
                  <div className="dashboard_title_area">
                    <h2>Mes Réservations</h2>
                    <p className="text">Gérez vos réservations</p>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="dashboard_search_meta d-flex justify-content-end align-items-center gap-3">
                    <div className="view-toggle">
                      <div className="btn-group" role="group">
                        <button
                          type="button"
                          className={`btn ${viewMode === 'table' ? 'btn-thm' : 'btn-light'}`}
                          onClick={() => setViewMode('table')}
                        >
                          <i className="far fa-table me-2"></i>
                          Tableau
                        </button>
                        <button
                          type="button"
                          className={`btn ${viewMode === 'calendar' ? 'btn-thm' : 'btn-light'}`}
                          onClick={() => setViewMode('calendar')}
                        >
                          <i className="far fa-calendar-alt me-2"></i>
                          Calendrier
                        </button>
                      </div>
                    </div>
                    <div className="select-wrapper" style={{ minWidth: '200px' }}>
                      <select
                        value={selectedStatus}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className="form-select"
                      >
                        {statusOptions.map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-xl-12">
                  <div className="ps-widget bgc-white bdrs12 default-box-shadow2 mb30 overflow-hidden position-relative">
                    {error && (
                      <div className="alert alert-danger">
                        {error}
                        <button 
                          className="btn btn-link" 
                          onClick={() => fetchReservations(currentPage)}
                        >
                          Réessayer
                        </button>
                      </div>
                    )}

                    {isLoading ? (
                      <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Chargement...</span>
                        </div>
                      </div>
                    ) : (
                      <>
                        {viewMode === 'table' ? (
                          <>
                            <ReservationsTable
                              reservations={reservations}
                              currentPage={currentPage}
                              totalPages={totalPages}
                              onDelete={handleDelete}
                              onShowDetails={handleShowDetails}
                              isLoading={isLoading}
                            />

                            {totalPages > 1 && (
                              <div className="mt30">
                                <Pagination
                                  currentPage={currentPage}
                                  totalPages={totalPages}
                                  onPageChange={handlePageChange}
                                />
                              </div>
                            )}
                          </>
                        ) : (
                          <ReservationsCalendar
                            reservations={reservations}
                            onEventClick={handleShowDetails}
                          />
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <Footer />
          </div>
        </div>
      </div>

      {/* Modals */}
      <ReservationDetailsModal
        reservation={selectedReservation}
        isOpen={showDetailsModal}
        onClose={() => {
          setShowDetailsModal(false);
          setSelectedReservation(null);
        }}
      />

      {/* Modal de confirmation de suppression */}
      {showDeleteModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmer la suppression</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setReservationToDelete(null);
                  }}
                ></button>
              </div>
              <div className="modal-body">
                <p>Êtes-vous sûr de vouloir supprimer cette réservation ? Cette action est irréversible.</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="ud-btn btn-thm2"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setReservationToDelete(null);
                  }}
                >
                  Annuler
                </button>
                <button
                  type="button"
                  className="ud-btn btn-thm"
                  onClick={confirmDelete}
                >
                  Confirmer la suppression
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .view-toggle {
          margin-right: 1rem;
        }

        .btn-group .btn {
          border-radius: 0;
        }

        .btn-group .btn:first-child {
          border-top-left-radius: 4px;
          border-bottom-left-radius: 4px;
        }

        .btn-group .btn:last-child {
          border-top-right-radius: 4px;
          border-bottom-right-radius: 4px;
        }

        .select-wrapper select {
          height: 40px;
          border-radius: 4px;
          border-color: #ddd;
        }

        .dashboard_search_meta {
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .dashboard_search_meta {
            justify-content: flex-start !important;
          }

          .view-toggle,
          .select-wrapper {
            width: 100%;
            margin-bottom: 1rem;
          }
        }
      `}</style>
    </>
  );
};

export default DashboardMyReservations;