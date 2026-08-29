"use client";

import { useApi } from "@/lib/api-client";
import useAuthStore from "@/services/auth.service";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import Modal from 'react-modal';
import { useState, useEffect } from "react";

interface Agency {
  id: number;
  title: string;
  description: string;
  email: string;
  contact: string;
  isActive: boolean;
  enable: boolean;
  establismentDate: string;
  createdAt: string;
  updatedAt: string;
}

interface Agent {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  userType: string;
  agency: Agency;
  adminAgency: boolean;
  enable: boolean;
  lastConnexion: string;
  createdAt: string;
  updatedAt: string;
  password: string;
  refreshToken: string;
  image: string;
  status?: 'PENDING' | 'ACCEPTED' | 'REFUSED';
}

interface ModalConfig {
  isOpen: boolean;
  type: 'validate' | 'invalidate' | null;
  agent: Agent | null;
}

const EmptyState = ({ message }: { message: string }) => (
  <div className="col-12 text-center py-5">
    <h3>Aucun agent trouvé</h3>
    <p>{message}</p>
  </div>
);

const AgentCard = ({ 
  agent, 
  onAction,
  isPending,
  isRefused
}: { 
  agent: Agent;
  onAction: (agent: Agent, action: string) => void;
  isPending: boolean;
  isRefused: boolean;
}) => (
  <motion.div
    className="col-sm-6 col-md-6 p-3"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.3 }}
  >
    <div className="feature-style2 mb10 bg-white bg-gradient border rounded hover-shadow p-3">
      <div className="feature-content pt10">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h6 className="title mb-1">{agent.firstName} {agent.lastName}</h6>
          <span className={`badge ${agent.adminAgency ? 'bg-primary' : 'bg-secondary'}`}>
            {agent.adminAgency ? 'Administrateur' : 'Agent'}
          </span>
        </div>
        <p className="text mb-1">{agent.email}</p>
        <p className="text mb-1">{agent.contact}</p>
        
        <div className="agent-actions mt-3 d-flex gap-2 justify-content-end">
          {(isPending || isRefused) ? (
            <>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-sm btn-success"
                onClick={() => onAction(agent, 'validate')}
              >
                <i className="fas fa-check me-1"></i> Valider
              </motion.button>
              {!isRefused && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn btn-sm btn-danger"
                  onClick={() => onAction(agent, 'invalidate')}
                >
                  <i className="fas fa-times me-1"></i> Refuser
                </motion.button>
              )}
            </>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-sm btn-danger"
              onClick={() => onAction(agent, 'invalidate')}
            >
              <i className="fas fa-times me-1"></i> Invalider
            </motion.button>
          )}
        </div>
      </div>
    </div>
  </motion.div>
);

const ConfirmationModal = ({ 
  modalConfig, 
  onClose, 
  onConfirm 
}: { 
  modalConfig: ModalConfig; 
  onClose: () => void;
  onConfirm: () => void;
}) => {
  const actionMessages = {
    validate: "valider",
    invalidate: "invalider"
  };

  const actionStyles = {
    validate: "btn-success",
    invalidate: "btn-danger"
  };

  return (
    <Modal
      isOpen={modalConfig.isOpen}
      onRequestClose={onClose}
      className="modal-content position-absolute top-50 start-50 translate-middle"
      overlayClassName="modal-overlay position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
      style={{
        content: {
          maxWidth: '500px',
          width: '90%',
          border: 'none',
          borderRadius: '8px',
          padding: '20px',
        }
      }}
    >
      <div className="modal-header border-bottom pb-3">
        <h5 className="modal-title">Confirmation</h5>
        <button type="button" className="btn-close" onClick={onClose}></button>
      </div>
      <div className="modal-body py-4">
        <p>
          Êtes-vous sûr de vouloir {modalConfig.type && actionMessages[modalConfig.type]} l'agent{' '}
          <strong>{modalConfig.agent?.firstName} {modalConfig.agent?.lastName}</strong> ?
        </p>
      </div>
      <div className="modal-footer border-top pt-3">
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Annuler
        </button>
        <button 
          type="button" 
          className={`btn ${modalConfig.type && actionStyles[modalConfig.type]}`}
          onClick={onConfirm}
        >
          Confirmer
        </button>
      </div>
    </Modal>
  );
};

const AvailableAgent: React.FC = () => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalConfig, setModalConfig] = useState<ModalConfig>({
    isOpen: false,
    type: null,
    agent: null
  });
  const [activeTab, setActiveTab] = useState<'ACCEPTED' | 'PENDING' | 'REFUSED'>('ACCEPTED');
  
  const api = useApi();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!user?.id || !isAuthenticated) {
      setIsLoading(false);
      return;
    }

    const fetchAgents = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await api.get<Agent[]>(`/agencies/${user?.agency?.id}/users?status=${activeTab}`);
        setAgents(response);
      } catch (error: any) {
        console.error("Error fetching agents:", error);
        setError(error.message || "Une erreur est survenue lors du chargement des agents");
        toast.error("Erreur lors du chargement des agents");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAgents();
  }, [user?.id, isAuthenticated, activeTab]);

  const handleAction = (agent: Agent, action: 'validate' | 'invalidate') => {
    setModalConfig({
      isOpen: true,
      type: action,
      agent: agent
    });
  };

  const confirmAction = async () => {
    if (!modalConfig.agent || !modalConfig.type) return;

    try {
      const endpoint = `/agencies/${user?.agency?.id}/${modalConfig.type}/${modalConfig.agent.id}`;
      await api.put(endpoint);

      // Refresh the agents list
      const response = await api.get<Agent[]>(`/agencies/${user?.agency?.id}/users?status=${activeTab}`);
      setAgents(response);
      
      toast.success(`Agent ${modalConfig.type === 'validate' ? 'validé' : 'invalidé'} avec succès`);
    } catch (error) {
      toast.error("Une erreur est survenue lors de l'action");
    } finally {
      setModalConfig({ isOpen: false, type: null, agent: null });
    }
  };

  return (
    <div className="container-fluid">
      <ul className="nav nav-tabs mb-4 d-flex" role="tablist">
        <li className="nav-item flex-grow-1" role="presentation">
          <button
            className={`nav-link w-100 ${activeTab === 'ACCEPTED' ? 'active' : ''}`}
            onClick={() => setActiveTab('ACCEPTED')}
            role="tab"
          >
            Agents validés
          </button>
        </li>
        <li className="nav-item flex-grow-1" role="presentation">
          <button
            className={`nav-link w-100 ${activeTab === 'PENDING' ? 'active' : ''}`}
            onClick={() => setActiveTab('PENDING')}
            role="tab"
          >
            Agents en attente
          </button>
        </li>
        <li className="nav-item flex-grow-1" role="presentation">
          <button
            className={`nav-link w-100 ${activeTab === 'REFUSED' ? 'active' : ''}`}
            onClick={() => setActiveTab('REFUSED')}
            role="tab"
          >
            Agents refusés
          </button>
        </li>
      </ul>

      <div className="tab-content">
        <div className="tab-pane fade show active">
          {isLoading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Chargement...</span>
              </div>
            </div>
          ) : error ? (
            <div className="alert alert-danger" role="alert">{error}</div>
          ) : agents.length === 0 ? (
            <EmptyState 
              message={
                activeTab === 'ACCEPTED' ? "Aucun agent validé." :
                activeTab === 'PENDING' ? "Aucun agent en attente." :
                "Aucun agent refusé."
              } 
            />
          ) : (
            <div className="row p-3">
              <AnimatePresence>
                {agents.map((agent) => (
                  <AgentCard
                    key={agent.id}
                    agent={agent}
                    onAction={handleAction}
                    isPending={activeTab === 'PENDING'}
                    isRefused={activeTab === 'REFUSED'}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      <ConfirmationModal
        modalConfig={modalConfig}
        onClose={() => setModalConfig({ isOpen: false, type: null, agent: null })}
        onConfirm={confirmAction}
      />

      <style jsx>{`
        .filters-container {
          background: #f8f9fa;
          padding: 1rem;
          border-radius: 8px;
        }
        
        .feature-style2 {
          transition: all 0.3s ease;
        }
        
        .hover-shadow:hover {
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
        }
        
        .agent-actions {
          border-top: 1px solid #eee;
          padding-top: 1rem;
        }

        .modal-overlay {
          z-index: 1000;
        }

        .modal-content {
          z-index: 1001;
        }

        .nav-tabs .nav-link {
          color: #495057;
          border: 1px solid transparent;
          border-radius: 0.25rem 0.25rem 0 0;
          margin-bottom: -1px;
          padding: 0.75rem 1.25rem;
          transition: all 0.2s ease-in-out;
        }

        .nav-tabs .nav-link:hover {
          border-color: #e9ecef #e9ecef #dee2e6;
          isolation: isolate;
        }

        .nav-tabs .nav-link.active {
          color: #0d6efd;
          background-color: #fff;
          border-color: #dee2e6 #dee2e6 #fff;
        }

        .nav-tabs {
          border-bottom: 1px solid #dee2e6;
          margin-bottom: 1.5rem;
        }

        .badge {
          font-size: 0.85em;
          padding: 0.35em 0.65em;
        }

        .btn-sm {
          padding: 0.25rem 0.5rem;
          font-size: 0.875rem;
          border-radius: 0.2rem;
        }

        .gap-2 {
          gap: 0.5rem;
        }

        .feature-content {
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .feature-content .agent-actions {
          margin-top: auto;
        }

        @media (max-width: 768px) {
          .filters-container {
            padding: 0.75rem;
          }
          
          .nav-tabs .nav-link {
            padding: 0.5rem 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default AvailableAgent;