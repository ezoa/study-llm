"use client";
import { useApi } from "@/lib/api-client";
import useAuthStore from "@/services/auth.service";
import { useState } from "react";
import { toast } from "react-hot-toast";

const ProfessionalInfo = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const api = useApi();
  const [agencyInfo, setAgencyInfo] = useState({
    title: user?.agency?.title || "",
    description: user?.agency?.description || "",
    email: user?.agency?.email || "",
    contact: user?.agency?.contact || "",
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setAgencyInfo({ ...agencyInfo, [e.target.name]: e.target.value });
  };

  const handleSaveChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.put(`/agencies/${user.agency.id}`, agencyInfo);

      const modal = document.getElementById('editAgencyModal');
      if (modal) {
        modal.classList.remove('show');
        document.body.classList.remove('modal-open');
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) {
          backdrop.remove();
        }
      }

      toast.success("Informations mises à jour avec succès");
    } catch (error) {
      console.error("Error updating agency information:", error);
      toast.error("Erreur lors de la mise à jour des informations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="widget-wrapper mb-0">
      <h6 className="title fz17 mb35">Professional Information</h6>
      
      {/* Affichage des informations */}
      <div className="list-news-style d-flex align-items-center justify-content-between mb10">
        <div className="flex-shrink-0">
          <h6 className="fz14 mb-0">Agency Name</h6>
        </div>
        <div className="news-content flex-shrink-1 ms-3 text-end">
          <p className="text mb-0 fz14">{agencyInfo.title}</p>
        </div>
      </div>
      <div className="list-news-style d-flex align-items-center justify-content-between mb10">
        <div className="flex-shrink-0">
          <h6 className="fz14 mb-0">Description</h6>
        </div>
        <div className="news-content flex-shrink-1 ms-3 text-end">
          <p className="text mb-0 fz14">{agencyInfo.description}</p>
        </div>
      </div>
      <div className="list-news-style d-flex align-items-center justify-content-between mb10">
        <div className="flex-shrink-0">
          <h6 className="fz14 mb-0">Email</h6>
        </div>
        <div className="news-content flex-shrink-1 ms-3 text-end">
          <p className="text mb-0 fz14">{agencyInfo.email}</p>
        </div>
      </div>
      <div className="list-news-style d-flex align-items-center justify-content-between mb10">
        <div className="flex-shrink-0">
          <h6 className="fz14 mb-0">Contact</h6>
        </div>
        <div className="news-content flex-shrink-1 ms-3 text-end">
          <p className="text mb-0 fz14">{agencyInfo.contact}</p>
        </div>
      </div>
      <br />
      <button
        className="ud-btn btn-thm w-100 mt-10"
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#editAgencyModal"
      >
        Modifier
        <i className="fal fa-pen ms-2"></i>
      </button>

      {/* Modal d'édition */}
      <div className="modal fade" id="editAgencyModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <form onSubmit={handleSaveChanges}>
              <div className="modal-header">
                <h5 className="modal-title">Modifier les informations</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  data-bs-dismiss="modal" 
                  aria-label="Close"
                ></button>
              </div>
              
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Nom de l'agence</label>
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    value={agencyInfo.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    value={agencyInfo.description}
                    onChange={handleInputChange}
                    rows={3}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={agencyInfo.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Contact</label>
                  <input
                    type="tel"
                    className="form-control"
                    name="contact"
                    value={agencyInfo.contact}
                    onChange={handleInputChange}
                    pattern="^0[1-9][0-9]{8}$"
                    title="Veuillez entrer un numéro de téléphone valide (10 chiffres commençant par 0)"
                    required
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  data-bs-dismiss="modal"
                >
                  Annuler
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span 
                        className="spinner-border spinner-border-sm me-2" 
                        role="status" 
                        aria-hidden="true"
                      ></span>
                      Enregistrement...
                    </>
                  ) : (
                    "Enregistrer"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalInfo;