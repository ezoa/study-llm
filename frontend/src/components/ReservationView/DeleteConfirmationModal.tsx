const DeleteConfirmationModal = ({
    isOpen,
    onClose,
    onConfirm,
    loading
  }: {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    loading: boolean;
  }) => {
    if (!isOpen) return null;
  
    return (
      <div className="modal-backdrop">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0">
            <div className="modal-header border-0">
              <h5 className="modal-title">Confirmer l'annulation</h5>
              <button 
                type="button" 
                className="btn-close" 
                onClick={onClose}
                disabled={loading}
              ></button>
            </div>
            
            <div className="modal-body text-center py-4">
              <div className="warning-icon mb-3">
                <i className="fas fa-exclamation-triangle fa-3x text-warning"></i>
              </div>
              <h5 className="mb-3">Êtes-vous sûr ?</h5>
              <p className="text-muted mb-0">
                Vous êtes sur le point d'annuler cette réservation. Cette action ne peut pas être annulée.
              </p>
            </div>
  
            <div className="modal-footer border-0 justify-content-center gap-2">
              <button 
                type="button" 
                className="btn btn-outline-secondary px-4"
                onClick={onClose}
                disabled={loading}
              >
                <i className="fas fa-times me-2"></i>
                Annuler
              </button>
              <button 
                type="button" 
                className="btn btn-danger px-4"
                onClick={onConfirm}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Annulation en cours...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check me-2"></i>
                    Confirmer l'annulation
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
  
        <style jsx>{`
          .modal-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1050;
            padding: 1rem;
          }
  
          .modal-content {
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            max-width: 500px;
            width: 100%;
          }
  
          .warning-icon {
            width: 70px;
            height: 70px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            background-color: #fff3cd;
            color: #ffc107;
          }
  
          .btn {
            min-width: 140px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 0.5rem 1rem;
            font-weight: 500;
            transition: all 0.2s ease;
          }
  
          .btn:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }
        `}</style>
      </div>
    );
  };
  
  export default DeleteConfirmationModal;