"use client";
import useAuthStore from "@/services/auth.service";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const DboardMobileNavigation = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
    } finally {
      setIsLoading(false);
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
      title: "MAIN",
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
      title: "MANAGE LISTINGS",
      items: [
        ...(user.adminAgency
          ? [
            {
              href: "/dashboard-add-property",
              icon: "flaticon-new-tab",
              text: "Ajouter une propriétée",
            },
            {
              href: "/dashboard-my-properties",
              icon: "flaticon-home",
              text: "Mes propriétées",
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
              text: "Ajouter une propriétée",
            },
            {
              href: "/dashboard-my-properties",
              icon: "flaticon-home",
              text: "Mes propriétées",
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
      title: "MANAGE ACCOUNT",
      items: [
        {
          onClick: handleLogout,
          icon: "flaticon-logout",
          text: "Déconnexion",
        },
      ],
    },
  ];

  return (
    <div className="dashboard_navigationbar d-block d-lg-none">
      <div className="dropdown">
        <button
          className="dropbtn"
          onClick={() => setIsDropdownOpen((prevOpen) => !prevOpen)}
        >
          <i className="fa fa-bars pr10" /> Navigation Dashboard
        </button>
        <ul className={`dropdown-content ${isDropdownOpen ? "show" : ""}`}>
          {sidebarItems.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <p
                className={`fz15 fw400 ff-heading pl30 ${
                  sectionIndex === 0 ? "mt-0" : "mt30"
                }`}
              >
                {section.title}
              </p>
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className="sidebar_list_item">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={`items-center ${
                        pathname === item.href ? "-is-active" : ""
                      }`}
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <i className={`${item.icon} mr15`} />
                      {item.text}
                    </Link>
                  ) : (
                    <button
                      onClick={() => {
                        item.onClick?.();
                        setIsDropdownOpen(false);
                      }}
                      className="items-center border-0 bg-transparent w-100 text-start"
                      disabled={isLoading}
                    >
                      <i className={`${item.icon} mr15`} />
                      {isLoading && item.text === "Déconnexion" ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          Déconnexion en cours...
                        </>
                      ) : (
                        item.text
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>
          ))}
        </ul>
      </div>

      <style jsx>{`
        .dropdown-content {
          display: none;
          position: absolute;
          background-color: #fff;
          min-width: 250px;
          box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
          z-index: 1;
          border-radius: 5px;
          padding: 10px 0;
        }

        .dropdown-content.show {
          display: block;
        }

        .dropbtn {
          background-color: #fff;
          color: #484848;
          padding: 12px 20px;
          border: 1px solid #eee;
          border-radius: 5px;
          cursor: pointer;
          width: 100%;
          text-align: left;
          display: flex;
          align-items: center;
        }

        .dropbtn:hover {
          background-color: #f8f9fa;
        }

        .sidebar_list_item {
          padding: 8px 30px;
        }

        .sidebar_list_item a,
        .sidebar_list_item button {
          color: #484848;
          text-decoration: none;
          display: flex;
          align-items: center;
          padding: 10px 0;
          font-size: 14px;
        }

        .sidebar_list_item a.-is-active,
        .sidebar_list_item a:hover,
        .sidebar_list_item button:hover {
          color: #eb6753;
        }

        .sidebar_list_item button:disabled {
          color: #6c757d;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};

export default DboardMobileNavigation;