"use client";

import { useEffect, useState } from "react";
import DashboardHeader from "@/components/common/DashboardHeader";
import MobileMenu from "@/components/common/mobile-menu";
import DboardMobileNavigation from "@/components/property/dashboard/DboardMobileNavigation";
import Footer from "@/components/property/dashboard/Footer";
import SidebarDashboard from "@/components/property/dashboard/SidebarDashboard";
import AddPropertyTabContent from "@/components/property/dashboard/dashboard-add-property";
import useAuthStore from "@/services/auth.service";
import { toast } from "react-hot-toast";
import { useApi } from "@/lib/api-client";

export const dynamic = "force-dynamic";

const DashboardAddProperty = () => {
  const { user } = useAuthStore();
  const [hasValidSubscription, setHasValidSubscription] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const api = useApi();

  useEffect(() => {
    const checkSubscription = async () => {
      if (!user?.id) {
        setIsLoading(false);
        return;
      }
      
      try {
        await api.get(`/subscriptions/check/${user.id}`);
        setHasValidSubscription(true);
      } catch (error) {
        console.error("Erreur lors de la vérification de l'abonnement:", error);
        toast.error("Erreur lors de la vérification de l'abonnement");
        setHasValidSubscription(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkSubscription();
  }, [user?.id, api]);

  const LockedContent = () => (
    <div className="subscription-lock-overlay">
      <div className="lock-content text-center">
        <i className="fas fa-lock fa-3x mb-3"></i>
        <h3>Accès Limité</h3>
        <p>Vous devez avoir un abonnement valide pour ajouter des propriétés</p>
        <a href="/pricing" className="btn btn-primary mt-3">
          Voir les abonnements
        </a>
      </div>
    </div>
  );

  return (
    <>
      <DashboardHeader />
      <MobileMenu />

      <div className="dashboard_content_wrapper">
        <div className="dashboard dashboard_wrapper pr30 pr0-md">
          <SidebarDashboard />

          <div className="dashboard__main pl0-md">
            <div className="dashboard__content property-page bgc-f7">
              <div className="row d-block d-lg-none">
                <div className="col-lg-12">
                  <DboardMobileNavigation />
                </div>
              </div>

              <div className="row align-items-center pb40">
                <div className="col-lg-12">
                  <div className="dashboard_title_area">
                    <h2>Ajouter une nouvelle propriété</h2>
                    <p className="text">Nous sommes ravis de vous revoir!</p>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-xl-12">
                  <div className="ps-widget bgc-white bdrs12 default-box-shadow2 pt30 mb30 overflow-hidden position-relative">
                    {isLoading ? (
                      <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Chargement...</span>
                        </div>
                      </div>
                    ) : (
                      <>
                        {!hasValidSubscription && <LockedContent />}
                        <div className={!hasValidSubscription ? "blur-content" : ""}>
                          <div className="navtab-style1">
                            <AddPropertyTabContent />
                          </div>
                        </div>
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

      <style jsx>{`
        .subscription-lock-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(255, 255, 255, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .lock-content {
          padding: 2rem;
          max-width: 400px;
        }

        .lock-content i {
          color: #eb6753;
        }

        .blur-content {
          filter: blur(4px);
          pointer-events: none;
          user-select: none;
        }

        .btn-primary {
          background-color: #eb6753;
          border-color: #eb6753;
        }

        .btn-primary:hover {
          background-color: #d85744;
          border-color: #d85744;
        }
      `}</style>
    </>
  );
};

export default DashboardAddProperty;