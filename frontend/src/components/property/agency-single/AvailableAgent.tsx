"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useApi } from "@/lib/api-client";
import useAuthStore from "@/services/auth.service";
import { toast } from "react-hot-toast";
import CustomImage from "@/components/common/CustomImage";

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
}

const DEFAULT_AGENT_IMAGE = '/default-agent-image.png';

const AvailableAgent: React.FC = () => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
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
        const response = await api.get<Agent[]>(`/agencies/${user?.agency?.id}/users`);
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
  }, [user?.id, isAuthenticated]);

  // Composant pour le loader
  const SkeletonLoader = () => (
    <div className="col-sm-6 col-md-4 skeleton-loader-normal">
      <div className="feature-style2 mb30">
        <div className="feature-img">
          <div className="skeleton-loader bg-gray-200" style={{ height: "240px" }}></div>
        </div>
        <div className="feature-content pt20">
          <h6 className="title mb-1">
            <div className="skeleton-loader w-50 bg-gray-200" style={{ height: "20px" }}></div>
          </h6>
          <p className="text fz15">
            <div className="skeleton-loader w-25 bg-gray-200" style={{ height: "16px" }}></div>
          </p>
        </div>
      </div>
    </div>
  );

  // Composant pour l'état vide
  const EmptyState = () => (
    <div className="col-12">
      <div className="feature-style2 mb30 text-center py-5">
        <div className="empty-state-icon mb-4">
          <i className="fas fa-users-slash fa-3x text-muted"></i>
        </div>
        <h5 className="mb-3">Aucun agent disponible</h5>
        <p className="text-muted">Il n'y a actuellement aucun agent dans votre agence.</p>
      </div>
    </div>
  );

  // État de chargement
  if (isLoading) {
    return (
      <div className="row">
        {Array.from({ length: 3 }).map((_, index) => (
          <SkeletonLoader key={`skeleton-${index}`} />
        ))}
      </div>
    );
  }

  // État d'erreur
  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <i className="fas fa-exclamation-triangle me-2"></i>
        {error}
      </div>
    );
  }

  // État vide
  if (agents.length === 0) {
    return <EmptyState />;
  }

  // Rendu principal
  return (
    <div className="row">
      {agents.map((agent) => (
        <div className="col-sm-6 col-md-6" key={agent.id}>
          <div className="feature-style2 mb30 bg-white bg-gradient border rounded">
            {/* <div className="feature-img position-relative" style={{ height: "240px" }}>
              <Link href={`/agent-single/${agent.id}`}>
                

                <CustomImage
                  src={agent.image}
                  alt={`${agent.firstName} ${agent.lastName}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                />
              </Link>
              {agent.adminAgency && (
                <span className="admin-badge position-absolute top-0 end-0 m-2 badge bg-primary">
                  Admin
                </span>
              )}
            </div> */}
            <div className="feature-content pt20">
              <h6 className="title mb-1">
                <Link href={`/agent-single/${agent.id}`} className="text-decoration-none">
                  {agent.firstName} {agent.lastName}
                </Link>
              </h6>
              {agent.adminAgency && (
                <span className="admin-badge position-absolute top-0 end-0 m-2 badge bg-primary">
                  Admin
                </span>
              )}
              <div className="d-flex align-items-center gap-2">
                <p className="text fz15 mb-0">{agent.userType}</p>
                {agent.enable ? (
                  <span className="badge bg-success-subtle text-success">Actif</span>
                ) : (
                  <span className="badge bg-danger-subtle text-danger">Inactif</span>
                )}
              </div>
              <div className="agent-contacts mt-2">
                <small className="text-muted d-block mb-1">
                  <i className="fas fa-envelope me-1"></i>
                  {agent.email}
                </small>
                <small className="text-muted d-block">
                  <i className="fas fa-phone me-1"></i>
                  {agent.contact}
                </small>
              </div>
            </div>
          </div>
        </div>
      ))}

      <style jsx>{`
        .skeleton-loader-normal {
          background-color: #f0f0f0;
          animation: loading-normal 1.5s infinite;
        }

        @keyframes loading-normal {
          0% { opacity: 0.6; }
          50% { opacity: 0.8; }
          100% { opacity: 0.6; }
        }

        .admin-badge {
          font-size: 0.75rem;
          padding: 0.25rem 0.5rem;
        }

        .feature-img {
          overflow: hidden;
          border-radius: 12px;
          transition: transform 0.3s ease;
        }

        .feature-img:hover {
          transform: scale(1.02);
        }

        .feature-content {
          padding: 1.25rem;
        }

        .title a {
          color: inherit;
          transition: color 0.2s ease;
        }

        .title a:hover {
          color: #eb6753;
        }

        .empty-state-icon {
          color: #ddd;
        }
      `}</style>
    </div>
  );
};

export default AvailableAgent;