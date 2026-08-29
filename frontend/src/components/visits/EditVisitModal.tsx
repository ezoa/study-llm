import React, { useState } from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Visit } from '@/components/visits/VisitDetailsModal';

interface EditVisitModalProps {
  isOpen: boolean;
  onClose: () => void;
  visit: Visit | null;
  onSubmit: (id: string, data: { wishDate: string; description: string }) => Promise<void>;
}

const EditVisitModal: React.FC<EditVisitModalProps> = ({
  isOpen,
  onClose,
  visit,
  onSubmit,
}) => {
  const [formData, setFormData] = useState({
    wishDate: visit ? format(new Date(visit.wishDate), "yyyy-MM-dd'T'HH:mm") : '',
    description: visit?.description || '',
  });

  const [loading, setLoading] = useState(false);

  if (!isOpen || !visit) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!visit) return;

    try {
      setLoading(true);
      await onSubmit(visit.id, formData);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header border-0">
            <h5 className="modal-title">Modifier la visite</h5>
            <button type="button" className="btn-close" onClick={onClose} disabled={loading}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-4">
                <label className="form-label">Propriété</label>
                <p className="mb-0 fw-bold">{visit.property.title}</p>
                <small className="text-muted">
                  <i className="far fa-map-marker-alt me-1"></i>
                  {visit.property.address.display_name}
                </small>
              </div>

              <div className="mb-3">
                <label htmlFor="wishDate" className="form-label">Date et heure de visite</label>
                <input
                  type="datetime-local"
                  className="form-control"
                  id="wishDate"
                  value={formData.wishDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, wishDate: e.target.value }))}
                  min={format(new Date(), "yyyy-MM-dd'T'HH:mm")}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="description" className="form-label">Note (optionnel)</label>
                <textarea
                  className="form-control"
                  id="description"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Ajouter une note pour cette visite..."
                ></textarea>
              </div>
            </div>
            <div className="modal-footer border-0">
              <button 
                type="button" 
                className="btn btn-light" 
                onClick={onClose}
                disabled={loading}
              >
                Annuler
              </button>
              <button 
                type="submit" 
                className="ud-btn btn-thm"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Modification en cours...
                  </>
                ) : (
                  'Modifier la visite'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <style jsx>{`
        .modal {
          z-index: 1050;
        }

        .modal-content {
          border: none;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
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

export default EditVisitModal;