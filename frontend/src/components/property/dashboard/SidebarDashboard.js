"use client";
import useAuthStore from "@/services/auth.service";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const SidebarDashboard = () => {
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
      <div className="dashboard__sidebar d-none d-lg-block">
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
            // {
            //   href: "/dashboard-my-favourites",
            //   icon: "flaticon-like",
            //   text: "Mes favoris",
            // },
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
    <div className="dashboard__sidebar d-none d-lg-block">
      <div className="dashboard_sidebar_list">
        {sidebarItems.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <p
              className={`fz15 fw400 ff-heading ${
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
                      pathname == item.href ? "-is-active" : ""
                    }`}
                  >
                    <i className={`${item.icon} mr15`} />
                    {item.text}
                  </Link>
                ) : (
                  <button
                    onClick={item.onClick}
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
      </div>
    </div>
  );
};

export default SidebarDashboard;