"use client";

import LoginSignupModal from "@/components/common/login-signup-modal";
import MainMenu from "@/components/common/MainMenu";
import useAuthStore from "@/services/auth.service";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import "../css/header_style.css";

// Hook personnalisé pour gérer l'effet de scroll
const useScrollEffect = () => {
  const [navbar, setNavbar] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') { // Vérification côté client
      const changeBackground = () => {
        if (window.scrollY >= 10) {
          setNavbar(true);
        } else {
          setNavbar(false);
        }
      };

      window.addEventListener("scroll", changeBackground);
      return () => {
        window.removeEventListener("scroll", changeBackground);
      };
    }
  }, []);

  return navbar;
};

const Header = () => {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const navbar = useScrollEffect(); 
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
    }
  };

  return (
    <>
      <header
        className={`header-nav nav-homepage-style main-menu  ${
          navbar ? "sticky slideInDown animated" : ""
        }`}
      >
        <nav className="posr">
          <div className="container posr menu_bdrt1">
            <div className="row align-items-center justify-content-between">
              <div className="col-auto">
                <div className="d-flex align-items-center justify-content-between">
                  <div className="logos mr40">
                    <Link className="header-logo logo1" href="/">
                      <h3 className="">Baracah</h3>
                    </Link>
                    {/* <Link className="header-logo logo2" href="/">
                      <h3 className="">Baracah</h3>
                    </Link> */}
                  </div>

                  <MainMenu />
                </div>
              </div>

              <div className="col-auto">
                <div className="d-flex align-items-center">
                  {!isAuthenticated ? (
                    // Non connecté : Afficher Login/Register
                    <a
                      href="#"
                      className="login-info d-flex align-items-center"
                      data-bs-toggle="modal"
                      data-bs-target="#loginSignupModal"
                      role="button"
                    >
                      <i className="far fa-user-circle fz16 me-2" />
                      <span className="d-none d-xl-block">
                        Login / Register
                      </span>
                    </a>
                  ) : (
                    // Connecté : Afficher le menu utilisateur
                    <div className="position-relative">
                      <button
                        className="user-menu-btn d-flex align-items-center"
                        onClick={() => setShowUserMenu(!showUserMenu)}
                      >
                        <i className="far fa-user-circle fz16 me-2" />
                        <span className="d-none d-xl-block">
                          {user?.firstName || "Mon compte"}
                        </span>
                      </button>

                      {showUserMenu && (
                        <div
                          className="user-dropdown position-absolute bg-white rounded shadow-sm py-2"
                          style={{
                            top: "100%",
                            right: 0,
                            minWidth: "200px",
                            zIndex: 1000,
                          }}
                        >
                          <div className="px-3 py-2 border-bottom">
                            <div className="fw-bold">
                              {user?.firstName} {user?.lastName}
                            </div>
                            <small className="text-muted">{user?.email}</small>
                          </div>
                          {/* <Link
                            href="/dashboard"
                            className="dropdown-item d-flex align-items-center px-3 py-2 hover-bg-light"
                          >
                            <i className="far fa-tachometer-alt me-2"></i>
                            Tableau de bord
                          </Link> */}
                          {/* <Link
                            href="/profile"
                            className="dropdown-item d-flex align-items-center px-3 py-2 hover-bg-light"
                          >
                            <i className="far fa-user me-2"></i>
                            Mon profil
                          </Link>
                          {user?.userType === "AGENT" && (
                            <Link
                              href="/properties"
                              className="dropdown-item d-flex align-items-center px-3 py-2 hover-bg-light"
                            >
                              <i className="far fa-building me-2"></i>
                              Mes propriétés
                            </Link>
                          )} */}
                          {isAuthenticated && (!user?.adminAgency && (user?.userType == "USER")) && (
                            <Link
                              href="/user/profile"
                              className="dropdown-item d-flex align-items-center px-3 py-2 hover-bg-light"
                            >
                              <i className="far fa-user me-2"></i>
                              Mon profil
                            </Link>
                          )}
                          <button
                            onClick={handleLogout}
                            className="dropdown-item d-flex align-items-center px-3 py-2 hover-bg-light text-danger"
                          >
                            <i className="far fa-sign-out me-2"></i>
                            Déconnexion
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Bouton Tableau de bord uniquement pour les utilisateurs connectés */}
                  {isAuthenticated && (user?.adminAgency || (user?.userType == "AGENT")) && (
                    <Link
                      className="ud-btn add-property menu-btn bdrs60 mx-2 mx-xl-4"
                      href="/dashboard-home"
                    >
                      Tableau de bord
                      <i className="fal fa-arrow-right-long" />
                    </Link>
                  )}

                  {/* 
                    className="sidemenu-btn filter-btn-right"
                    href="#"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#SidebarPanel"
                    aria-controls="SidebarPanelLabel"
                  >
                    <Image
                      width={25}
                      height={9}
                      className="img-1"
                      src="/images/icon/nav-icon-white.svg"
                      alt="menu"
                    />
                    <Image
                      width={25}
                      height={9}
                      className="img-2"
                      src="/images/icon/nav-icon-dark.svg"
                      alt="menu"
                    />
                  </a> */}
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Signup Modal - seulement affiché si non connecté */}
      {!isAuthenticated && (
        <div className="signup-modal">
          <div
            className="modal fade"
            id="loginSignupModal"
            tabIndex={-1}
            aria-labelledby="loginSignupModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-dialog-scrollable modal-dialog-centered">
              <LoginSignupModal />
            </div>
          </div>
        </div>
      )}

      {/* DesktopSidebarMenu */}
      {/* <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="SidebarPanel"
        aria-labelledby="SidebarPanelLabel"
      >
        <SidebarPanel />
      </div> */}
    </>
  );
};

export default Header;