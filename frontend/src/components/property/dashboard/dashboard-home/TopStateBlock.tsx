"use client";

import { useEffect, useState } from "react";
import useAuthStore from "@/services/auth.service";
import { useApi } from "@/lib/api-client";

interface UserStats {
  nbComment: number;
  nbFavorite: number;
  nbReservation: number;
  nbCancelReservation: number;
  nbVisit: number;
  nbCancelVisit: number;
  nbProperties: number;
}

interface AdminStats {
  nbAgent: number;
}

const TopStateBlock = () => {
  const { user } = useAuthStore();
  const api = useApi();
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [adminStats, setAdminStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        
        // Récupérer les stats utilisateur
        const userStatsResponse = await api.get<UserStats>('/property-stats/user');
        setUserStats(userStatsResponse);

        // Récupérer le nombre d'agents si admin
        if (user?.adminAgency) {
          const adminStatsResponse = await api.get<AdminStats>('/users-stats');
          setAdminStats(adminStatsResponse);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des statistiques:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user?.adminAgency]);

  const getStatisticsData = () => {
    const stats = [
      {
        text: "Propriétés",
        title: userStats?.nbProperties || 0,
        icon: "flaticon-home",
      },
      {
        text: "Réservations",
        title: userStats?.nbReservation || 0,
        subtitle: userStats?.nbCancelReservation ? `${userStats.nbCancelReservation} annulées` : null,
        icon: "flaticon-search-chart",
      },
      {
        text: "Visites",
        title: userStats?.nbVisit || 0,
        subtitle: userStats?.nbCancelVisit ? `${userStats.nbCancelVisit} annulées` : null,
        icon: "flaticon-document",
      },
      {
        text: "Favoris",
        title: userStats?.nbFavorite || 0,
        icon: "flaticon-like",
      },
      {
        text: "Commentaires",
        title: userStats?.nbComment || 0,
        icon: "flaticon-review",
      },
    ];

    // Ajouter le nombre d'agents pour les admins
    if (user?.adminAgency && adminStats) {
      stats.unshift({
        text: "Agents",
        title: adminStats.nbAgent || 0,
        icon: "flaticon-user",
      });
    }

    return stats;
  };

  if (loading) {
    return (
      <>
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="col-sm-6 col-xxl-3 mb-3">
            <div className="d-flex justify-content-between statistics_funfact skeleton">
              <div className="details">
                <div className="text fz25 skeleton-text"></div>
                <div className="title skeleton-title"></div>
              </div>
              <div className="icon text-center skeleton-icon"></div>
            </div>
          </div>
        ))}
        <style jsx>{`
          .skeleton {
            background: #f0f0f0;
            border-radius: 8px;
            padding: 20px;
            position: relative;
            overflow: hidden;
          }

          .skeleton::after {
            content: "";
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            left: 0;
            animation: shimmer 2s infinite;
            background: linear-gradient(
              90deg,
              rgba(255, 255, 255, 0) 0%,
              rgba(255, 255, 255, 0.2) 50%,
              rgba(255, 255, 255, 0) 100%
            );
          }

          .skeleton-text {
            height: 20px;
            width: 70%;
            background: #e0e0e0;
            margin-bottom: 10px;
          }

          .skeleton-title {
            height: 30px;
            width: 40%;
            background: #e0e0e0;
          }

          .skeleton-icon {
            width: 50px;
            height: 50px;
            background: #e0e0e0;
            border-radius: 50%;
          }

          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>
      </>
    );
  }

  const statisticsData = getStatisticsData();

  return (
    <>
      {statisticsData.map((data, index) => (
        <div key={index} className="col-sm-6 col-xxl-3 mb-3">
          <div className="d-flex justify-content-between statistics_funfact">
            <div className="details">
              <div className="text fz25">{data.text}</div>
              <div className="title">{data.title}</div>
              {data.subtitle && (
                <div className="subtitle fz14 text-danger">
                  {data.subtitle}
                </div>
              )}
            </div>
            <div className="icon text-center">
              <i className={data.icon} />
            </div>
          </div>
        </div>
      ))}

      <style jsx>{`
        .statistics_funfact {
          background: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          transition: transform 0.2s ease;
        }

        .statistics_funfact:hover {
          transform: translateY(-2px);
        }

        .icon {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(235, 103, 83, 0.1);
          border-radius: 50%;
          color: #eb6753;
        }

        .title {
          font-size: 28px;
          font-weight: 600;
          margin: 5px 0;
          color: #222;
        }

        .subtitle {
          color: #dc3545;
          font-size: 14px;
        }

        .text {
          color: #666;
        }
      `}</style>
    </>
  );
};

export default TopStateBlock;