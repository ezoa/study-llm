"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import DashboardHeader from "@/components/common/DashboardHeader";
import MobileMenu from "@/components/common/mobile-menu";
import DboardMobileNavigation from "@/components/property/dashboard/DboardMobileNavigation";
import Footer from "@/components/property/dashboard/Footer";
import SidebarDashboard from "@/components/property/dashboard/SidebarDashboard";
import { useApi } from "@/lib/api-client";
import { toast } from "react-hot-toast";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import Flatpickr from "react-flatpickr";
import { French } from "flatpickr/dist/l10n/fr.js";
import "flatpickr/dist/themes/airbnb.css";
import Pagination from "@/components/property/Pagination";
import CustomImage from "@/components/common/CustomImage";
import VisitDetailsModal, { Visit } from "@/components/visits/VisitDetailsModal";
import VisitsCalendar from "@/components/calendar/VisitsCalendar";

const statusColors = {
  new: "style1",
  accepted: "style2",
  rejected: "style3",
  cancelled: "style4",
};

const statusLabels = {
  new: "Nouvelle",
  accepted: "Acceptée",
  rejected: "Rejetée",
  cancelled: "Annulée",
};

interface EditModalProps {
  visit: Visit | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, newDate: Date, newDescription: string) => Promise<void>;
}

const EditModal = ({ visit, isOpen, onClose, onSave }: EditModalProps) => {
  const [newDate, setNewDate] = useState<Date | null>(null);
  const [newDescription, setNewDescription] = useState("");
 
  useEffect(() => {
    if (visit) {
      setNewDate(new Date(visit.wishDate));
      setNewDescription(visit.description);
    }
  }, [visit]);

  if (!isOpen || !visit) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDate) return;

    try {
      await onSave(visit.id, newDate, newDescription);
      onClose();
    } catch (error) {
      console.error("Erreur lors de la mise à jour:", error);
    }
  };

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Modifier la visite</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Date de visite</label>
                <Flatpickr
                  value={newDate || undefined}
                  options={{
                    enableTime: true,
                    dateFormat: "d/m/Y H:i",
                    locale: French,
                    time_24hr: true,
                    minTime: "09:00",
                    maxTime: "18:00",
                  }}
                  onChange={(dates) => setNewDate(dates[0])}
                  className="form-control"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="form-control"
                  rows={3}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Annuler
              </button>
              <button type="submit" className="ud-btn btn-thm">
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const DashboardVisits = () => {
  const api = useApi();
  const [visits, setVisits] = useState<Visit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);
  const [selectedVisitForDetails, setSelectedVisitForDetails] = useState<Visit | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [viewMode, setViewMode] = useState<'table' | 'calendar'>('table');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const initialFetchDone = useRef(false);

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

  const fetchVisits = useCallback(async (page = 1) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await api.get(`/visites?page=${page}`);
      if (Array.isArray(response)) {
        setVisits(response);
        setTotalPages(Math.ceil(response.length / 10));
      }
    } catch (error) {
      console.error("Erreur lors du chargement des visites:", error);
      setError("Une erreur est survenue lors du chargement des visites");
    } finally {
      setIsLoading(false);
    }
  }, [api]);

  useEffect(() => {
    if (!initialFetchDone.current) {
      initialFetchDone.current = true;
      fetchVisits();
    }
  }, [fetchVisits]);

  const handleDelete = (id: string) => {
    setDeleteConfirmation({ isOpen: true, visitId: id });
  };

  const handleEdit = async (
    id: string,
    newDate: Date,
    newDescription: string
  ): Promise<void> => {
    try {
      await api.put(`/visites/${id}`, {
        wishDate: newDate.toISOString(),
        description: newDescription,
      });
      toast.success("Visite mise à jour avec succès");
      await fetchVisits(currentPage);
    } catch (error) {
      console.error("Error updating visit:", error);
      toast.error("Erreur lors de la mise à jour");
      throw error;
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchVisits(page);
  };

  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    isOpen: boolean;
    visitId: string | null;
  }>({
    isOpen: false,
    visitId: null,
  });

  const confirmDelete = async () => {
    if (!deleteConfirmation.visitId) return;

    try {
      await api.delete(`/visites/${deleteConfirmation.visitId}`);
      toast.success("Visite supprimée avec succès");
      fetchVisits(currentPage);
    } catch (error) {
      console.error("Error deleting visit:", error);
      toast.error("Erreur lors de la suppression");
    } finally {
      setDeleteConfirmation({ isOpen: false, visitId: null });
    }
  };

  const filteredVisits = visits.filter((visit) =>
    filterStatus === "all" ? true : visit.status === filterStatus
  );

  const renderVisitCards = () => (
    <div className="visit-cards-container">
      <div className="row px-1">
        {filteredVisits.map((visit) => (
          <div key={visit.id} className="col-6 mb-3 px-1">
            <div 
              className="visit-card bdrs12 bgc-white overflow-hidden h-100 d-flex flex-column position-relative"
              onClick={() => setSelectedVisitForDetails(visit)}
              style={{border: "1px solid rgba(0,0,0,0.1)"}}
            >
              {/* Bannière de statut */}
              {/* <div className={`status-banner ${statusColors[visit.status]}`}>
                {statusLabels[visit.status]}
              </div> */}
              
              {/* Image de la propriété */}
              <div className="position-relative" style={{ height: "120px" }}>
                <CustomImage
                  src={visit.property.thumbnails[0]}
                  alt={visit.property.title}
                  fill
                  className="property-image"
                  style={{ objectFit: 'cover' }}
                />
                {/* <CustomImage
                      src={visit.property.thumbnails[0]}
                      alt={visit.property.title}
                      fill
                      className="rounded"
                      style={{ objectFit: 'cover' }}
                    /> */}
                <div className="property-price">
                  {visit.property.listingType === 'rent' 
                    ? `${visit.property.rentalPrice?.toLocaleString().substring(0, 8)}... FCFA/m`
                    : `${visit.property.price?.toLocaleString().substring(0, 8)}... FCFA`
                  }
                </div>
              </div>
              
              {/* Contenu */}
              <div className="visit-content p-2 d-flex flex-column flex-grow-1">
                <div className="property-title mb-1 fw-bold text-truncate">
                  {visit.property.title}
                </div>
                
                <div className="property-type mb-1 small text-muted d-flex align-items-center">
                  <i className="fas fa-home me-1"></i>
                  <span className="text-truncate">{visit.property.propertyType.title}</span>
                </div>
                
                <div className="visit-date mb-1 small d-flex align-items-center">
                  <i className="far fa-calendar-alt me-1"></i>
                  <span>{format(new Date(visit.wishDate), "Pp", { locale: fr }).substring(0, 16)}</span>
                </div>
                
                <div className="visitor mb-2 small d-flex align-items-center">
                  <i className="far fa-user me-1"></i>
                  <span className="text-truncate">{visit.userInfo.firstName} {visit.userInfo.lastName}</span>
                </div>
                
                {/* Actions */}
                <div className="mt-auto d-flex gap-2 pt-2 border-top" onClick={e => e.stopPropagation()}>
                  <button
                    className="btn btn-sm btn-outline-primary flex-grow-1 d-flex align-items-center justify-content-center"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedVisit(visit);
                      setIsEditModalOpen(true);
                    }}
                  >
                    {/* <i className="fas fa-pen me-1"></i> */}
                    <span>Éditer</span>
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger flex-grow-1 d-flex align-items-center justify-content-center"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(visit.id);
                    }}
                  >
                    {/* <i className="fas fa-trash-alt me-1"></i> */}
                    <span>Supprimer</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTableContent = () => (
    <div className="packages_table table-responsive">
      <table className="table-style3 table">
        <thead className="t-head">
          <tr>
            <th scope="col">Date de visite</th>
            <th scope="col">Propriété</th>
            <th scope="col">Type</th>
            <th scope="col">Prix</th>
            <th scope="col">Demandeur</th>
            <th scope="col">Statut</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody className="t-body">
          {filteredVisits.map((visit) => (
            <tr 
              key={visit.id} 
              className="cursor-pointer"
              onClick={() => setSelectedVisitForDetails(visit)}
            >
              <td className="vam">
                {format(new Date(visit.wishDate), "Pp", { locale: fr })}
              </td>
              <td className="vam">
                <div className="property-info d-flex align-items-center gap-2">
                  <div 
                    className="property-thumbnail"
                    style={{ width: '60px', height: '40px', position: 'relative' }}
                  >
                    <CustomImage
                      src={visit.property.thumbnails[0]}
                      alt={visit.property.title}
                      fill
                      className="rounded"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="property-text">
                    <strong className="d-block text-truncate" style={{ maxWidth: '200px' }}>
                      {visit.property.title}
                    </strong>
                    <small className="text-muted text-truncate d-block" style={{ maxWidth: '200px' }}>
                      {visit.property.address.address.city}
                    </small>
                  </div>
                </div>
              </td>
              <td className="vam">{visit.property.propertyType.title}</td>
              <td className="vam">
                {visit.property.listingType === 'rent' 
                  ? `${visit.property.rentalPrice?.toLocaleString()} FCFA/mois`
                  : `${visit.property.price?.toLocaleString()} FCFA`
                }
              </td>
              <td className="vam">
                <div>
                  {visit.userInfo.firstName} {visit.userInfo.lastName}
                  <small className="d-block text-muted">{visit.userInfo.contact}</small>
                </div>
              </td>
              <td className="vam">
                <span className={`pending-style ${statusColors[visit.status]}`}>
                  {statusLabels[visit.status]}
                </span>
              </td>
              <td className="vam">
                <div className="d-flex gap-2" onClick={e => e.stopPropagation()}>
                  <button
                    className="btn btn-link btn-sm p-0 text-primary"
                    onClick={() => {
                      setSelectedVisit(visit);
                      setIsEditModalOpen(true);
                    }}
                  >
                    <i className="fas fa-pen"></i>
                  </button>
                  <button
                    className="btn btn-link btn-sm p-0 text-danger"
                    onClick={() => handleDelete(visit.id)}
                  >
                    <i className="fas fa-trash-alt"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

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
                    <h2>Liste des visites</h2>
                    <p className="text">Gérez les demandes de visites</p>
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
                    {/* <div className="select-wrapper">
                      <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="form-select"
                      >
                        <option value="all">Tous les statuts</option>
                        {Object.entries(statusLabels).map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div> */}
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-xl-12">
                  <div className="ps-widget bgc-white bdrs12 default-box-shadow2 mb30 overflow-hidden position-relative">
                    {error && (
                      <div className="alert alert-danger">
                        {error}
                        <button className="btn btn-link" onClick={() => fetchVisits(currentPage)}>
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
                            {isMobile ? (
                              <div>
                                {renderVisitCards()}
                              </div>
                            ) : (
                              renderTableContent()
                            )}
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
                          <VisitsCalendar
                            visits={filteredVisits}
                            onEventClick={(event) => {
                              const visit = visits.find(v => v.id === event.id);
                              if (visit) {
                                setSelectedVisitForDetails(visit);
                              }
                            }}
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
      <EditModal
        visit={selectedVisit}
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedVisit(null);
        }}
        onSave={handleEdit}
      />

      {/* Modal de confirmation de suppression */}
      {deleteConfirmation.isOpen && (
        <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmer la suppression</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setDeleteConfirmation({ isOpen: false, visitId: null })}
                ></button>
              </div>
              <div className="modal-body">
                <p>Êtes-vous sûr de vouloir supprimer cette visite ? Cette action est irréversible.</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="ud-btn btn-thm2"
                  onClick={() => setDeleteConfirmation({ isOpen: false, visitId: null })}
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

      {/* Modal de détails de la visite */}
      <VisitDetailsModal
        visit={selectedVisitForDetails}
        isOpen={!!selectedVisitForDetails}
        onClose={() => setSelectedVisitForDetails(null)}
      />

      <style jsx>{`
        .cursor-pointer {
          cursor: pointer;
        }

        .property-info {
          min-width: 200px;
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

        .select-wrapper {
          min-width: 200px;
        }

        .view-toggle {
          margin-right: 1rem;
        }

        .pending-style {
          padding: 0.25rem 0.75rem;
          border-radius: 50px;
          font-size: 0.875rem;
          font-weight: 500;
          display: inline-block;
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

        .btn-link {
          text-decoration: none;
          padding: 0.25rem;
        }

        /* Styles pour l'affichage des cartes sur mobile */
        .visit-card {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .visit-card:hover {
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
      `}</style>
    </>
  );
};

export default DashboardVisits;