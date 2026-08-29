"use client";
import useAuthStore from "@/services/auth.service";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Sheet } from "react-modal-sheet";
import { ChevronRight, Menu, X } from "lucide-react";

const DboardMobileNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<number | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  // Fermer le sheet lorsque l'URL change (navigation)
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
    } finally {
      setIsLoading(false);
      setIsOpen(false);
    }
  };

  // Vérifier si l'utilisateur est authentifié et s'il a des informations valides
  if (!isAuthenticated || !user) {
    return (
      <div className="dashboard_navigationbar d-block d-lg-none">
        {isLoading ? (
          <div className="d-flex justify-content-center align-items-center h-100">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  const sidebarItems = [
    {
      title: "TABLEAU DE BORD",
      items: [
        ...(user.adminAgency
          ? [
              {
                href: "/dashboard-agents",
                icon: "flaticon-chat-1",
                text: "Agents",
              },
              {
                href: "/dashboard-home",
                icon: "flaticon-discovery",
                text: "Dashboard",
              },
            ]
          : [
            {
              href: "/dashboard-home",
              icon: "flaticon-discovery",
              text: "Profile",
            },
          ]),
      ],
    },
    {
      title: "PROPRIÉTÉS",
      items: [
        ...(user.adminAgency
          ? [
            {
              href: "/dashboard-add-property",
              icon: "flaticon-new-tab",
              text: "Ajouter une propriété",
            },
            {
              href: "/dashboard-my-properties",
              icon: "flaticon-home",
              text: "Mes propriétés",
            },
            {
              href: "/dashboard-my-visites",
              icon: "flaticon-home",
              text: "Demande de visites",
            },
            {
              href: "/dashboard-my-reservations",
              icon: "flaticon-home",
              text: "Réservations",
            },
          ]
          : [
            {
              href: "/dashboard-add-property",
              icon: "flaticon-new-tab",
              text: "Ajouter une propriété",
            },
            {
              href: "/dashboard-my-properties",
              icon: "flaticon-home",
              text: "Mes propriétés",
            },
            {
              href: "/dashboard-my-visites",
              icon: "flaticon-home",
              text: "Mes visites",
            },
            {
              href: "/dashboard-my-reservations",
              icon: "flaticon-home",
              text: "Mes Réservations",
            },
          ]),
      ],
    },
    {
      title: "COMPTE",
      items: [
        {
          onClick: handleLogout,
          icon: "flaticon-logout",
          text: "Déconnexion",
        },
      ],
    },
  ];

  const toggleSection = (index: number) => {
    setActiveSection(activeSection === index ? null : index);
  };

  return (
    <div className="dashboard_navigationbar d-block d-lg-none">
      {/* Bouton pour ouvrir le bottom sheet */}
      <button 
        className="mobile-nav-btn d-flex align-items-center justify-content-between w-100 position-relative"
        onClick={() => setIsOpen(true)}
        aria-label="Navigation menu"
      >
        <div className="d-flex align-items-center gap-3">
          <div className="menu-icon-wrapper">
            <Menu size={22} className="menu-icon" />
            <div className="menu-icon-ripple"></div>
          </div>
          <div className="nav-text-container">
            <span className="nav-text fw-medium">Navigation Dashboard</span>
            <span className="nav-subtext text-muted">Gérez vos propriétés</span>
          </div>
        </div>
        <div className="d-flex align-items-center">
          <div className="notification-badge">
            <span className="badge bg-primary rounded-pill">3</span>
            <div className="notification-pulse"></div>
          </div>
          <div className="chevron-wrapper">
            <ChevronRight size={18} className="chevron-icon" />
          </div>
        </div>
        <div className="btn-hover-effect"></div>
        <div className="btn-active-effect"></div>
      </button>

      <style jsx>{`
        .mobile-nav-btn {
          background: linear-gradient(145deg, #ffffff, #f5f5f5);
          border: 1px solid rgba(0,0,0,0.05);
          border-radius: 12px;
          padding: 16px;
          box-shadow: 5px 5px 10px #e6e6e6, -5px -5px 10px #ffffff;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .menu-icon-wrapper {
          position: relative;
          padding: 8px;
          border-radius: 50%;
          background: #fff;
          box-shadow: inset 2px 2px 5px #e6e6e6, inset -2px -2px 5px #ffffff;
        }

        .menu-icon-ripple {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          transform: scale(0.8);
          opacity: 0;
          transition: all 0.4s ease;
          background: rgba(235, 103, 83, 0.15);
        }

        .nav-text-container {
          display: flex;
          flex-direction: column;
        }

        .nav-subtext {
          font-size: 12px;
          margin-top: 2px;
        }

        .notification-badge {
          position: relative;
          margin-right: 16px;
        }

        .notification-pulse {
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid #eb6753;
          animation: pulse 2s infinite;
        }

        .chevron-wrapper {
          padding: 8px;
          border-radius: 50%;
          transition: transform 0.3s ease;
        }

        .mobile-nav-btn:hover {
          transform: translateY(-2px);
          box-shadow: 8px 8px 16px #e6e6e6, -8px -8px 16px #ffffff;
        }

        .mobile-nav-btn:hover .menu-icon-ripple {
          transform: scale(1.5);
          opacity: 1;
        }

        .mobile-nav-btn:hover .chevron-wrapper {
          transform: translateX(4px);
        }

        @keyframes pulse {
          0% { transform: scale(0.95); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.5; }
          100% { transform: scale(0.95); opacity: 1; }
        }
      `}</style>

      {/* Bottom Sheet */}
      <Sheet 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        detent="content-height"
        disableDrag={false}
      >
        <Sheet.Container className="sheet-container">
          <Sheet.Header className="sheet-header">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="sheet-title mb-0">Menu de navigation</h5>
              <button 
                className="close-btn" 
                onClick={() => setIsOpen(false)}
                aria-label="Fermer"
              >
                <X size={24} />
              </button>
            </div>
          </Sheet.Header>
          <Sheet.Content className="sheet-content">
            <div className="sheet-inner-content">
              {sidebarItems.map((section, sectionIndex) => (
                <div key={sectionIndex} className="nav-section">
                  <div 
                    className="section-header"
                    onClick={() => toggleSection(sectionIndex)}
                  >
                    <h6 className="section-title">{section.title}</h6>
                    <ChevronRight 
                      size={20} 
                      className={`section-arrow ${activeSection === sectionIndex ? 'rotate' : ''}`} 
                    />
                  </div>
                  
                  <div className={`section-items ${activeSection === sectionIndex ? 'expanded' : ''}`}>
                    {section.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="nav-item">
                        {item.href ? (
                          <Link
                            href={item.href}
                            className={`nav-link ${pathname === item.href ? "active" : ""}`}
                          >
                            <i className={`${item.icon} nav-icon`} />
                            <span>{item.text}</span>
                          </Link>
                        ) : (
                          <button
                            onClick={item.onClick}
                            className="nav-link logout-btn"
                            disabled={isLoading}
                          >
                            <i className={`${item.icon} nav-icon`} />
                            {isLoading && item.text === "Déconnexion" ? (
                              <span className="d-flex align-items-center">
                                <span
                                  className="spinner-border spinner-border-sm me-2"
                                  role="status"
                                  aria-hidden="true"
                                ></span>
                                Déconnexion en cours...
                              </span>
                            ) : (
                              <span>{item.text}</span>
                            )}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Sheet.Content>
        </Sheet.Container>
        <Sheet.Backdrop onTap={() => setIsOpen(false)} />
      </Sheet>

      <style jsx>{`
        .mobile-nav-btn {
          background-color: white;
          border: 1px solid #eaeaea;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          width: 100%;
          padding: 14px;
          display: flex;
          align-items: center;
          transition: all 0.3s ease;
        }

        .mobile-nav-btn:hover {
          background-color: #f8f9fa;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .menu-icon {
          margin-right: 12px;
          color: #eb6753;
        }

        .nav-text {
          font-size: 15px;
          font-weight: 500;
          color: #333;
        }

        :global(.sheet-container) {
          border-top-left-radius: 20px !important;
          border-top-right-radius: 20px !important;
          box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1) !important;
        }

        :global(.sheet-header) {
          padding: 16px 20px;
          border-bottom: 1px solid #f0f0f0;
        }

        :global(.sheet-title) {
          font-weight: 600;
          color: #333;
        }

        :global(.close-btn) {
          background: transparent;
          border: none;
          padding: 4px;
          color: #666;
          border-radius: 50%;
        }

        :global(.close-btn:hover) {
          background: #f5f5f5;
        }

        :global(.sheet-content) {
          padding: 0;
          overflow-y: auto;
          max-height: 70vh;
        }

        :global(.sheet-inner-content) {
          padding: 10px 0;
        }

        :global(.nav-section) {
          margin-bottom: 5px;
        }

        :global(.section-header) {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 20px;
          background-color: #f9f9f9;
          cursor: pointer;
          border-radius: 8px;
          margin: 0 10px;
        }

        :global(.section-title) {
          margin: 0;
          font-size: 13px;
          font-weight: 600;
          color: #777;
          letter-spacing: 0.5px;
        }

        :global(.section-arrow) {
          transition: transform 0.3s ease;
        }

        :global(.section-arrow.rotate) {
          transform: rotate(90deg);
        }

        :global(.section-items) {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
        }

        :global(.section-items.expanded) {
          max-height: 500px;
        }

        :global(.nav-item) {
          padding: 5px 20px;
        }

        :global(.nav-link) {
          display: flex;
          align-items: center;
          padding: 12px 15px;
          text-decoration: none;
          color: #555;
          border-radius: 8px;
          transition: all 0.2s ease;
          background: transparent;
          border: none;
          width: 100%;
          text-align: left;
          font-size: 15px;
        }

        :global(.nav-link:hover), :global(.nav-link.active) {
          background-color: rgba(235, 103, 83, 0.08);
          color: #eb6753;
        }

        :global(.nav-icon) {
          margin-right: 15px;
          font-size: 18px;
          width: 20px;
          text-align: center;
        }

        :global(.logout-btn) {
          color: #f44336;
        }

        :global(.logout-btn:hover) {
          background-color: rgba(244, 67, 54, 0.08);
        }
      `}</style>
    </div>
  );
};

export default DboardMobileNavigation;