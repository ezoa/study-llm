"use client";

import dynamic from 'next/dynamic';
import MainMenu from "@/components/common/MainMenu";
import useAuthStore from "@/services/auth.service";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LanguageSwitcher from './LanguageSwitcher';
import { useLocale, useTranslations } from 'next-intl';

const LoginSignupModal = dynamic(() => import('@/components/common/login-signup-modal'), {
  ssr: false
});

const useScrollEffect = () => {
  const [navbar, setNavbar] = useState(false);

  useEffect(() => {
    const changeBackground = () => {
      if (window.scrollY >= 10) {
        setNavbar(true);
      } else {
        setNavbar(false);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener("scroll", changeBackground);
      return () => window.removeEventListener("scroll", changeBackground);
    }
  }, []);

  return navbar;
};

const DefaultHeader = () => {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const navbar = useScrollEffect(); 
  const [showUserMenu, setShowUserMenu] = useState(false);
  const t = useTranslations('common');
  const locale = useLocale();

  useEffect(() => {
    try {
      console.log("Locale disponible:", locale);
      console.log("Traductions disponibles pour 'common':", {
        login: t.raw('login'),
        register: t.raw('register'),
        myAccount: t.raw('myAccount'),
        // etc.
      });
    } catch (error) {
      console.error("Erreur avec les traductions:", error);
    }
  }, [t, locale]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleClickOutside = (event: MouseEvent) => {
        const dropdown = document.getElementById('user-dropdown');
        const button = document.getElementById('user-menu-btn');
        
        if (dropdown && button && 
            !dropdown.contains(event.target as Node) && 
            !button.contains(event.target as Node)) {
          setShowUserMenu(false);
        }
      };

      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, []);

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
        className={`header-nav nav-homepage-style light-header menu-home4 main-menu ${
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
                      <h4 className="">Baracah</h4>
                    </Link>
                  </div>
                  <MainMenu />
                </div>
              </div>

              <div className="col-auto">
                <div className="d-flex align-items-center">
                  {/* Intégration du sélecteur de langue */}
                  <LanguageSwitcher />
                  
                  {!isAuthenticated ? (
                    <a
                      href="#"
                      className="login-info d-flex align-items-center"
                      data-bs-toggle="modal"
                      data-bs-target="#loginSignupModal"
                      role="button"
                    >
                      <i className="far fa-user-circle fz16 me-2" />
                      <span className="d-none d-xl-block">
                        {t('login')} / {t('register')}
                      </span>
                    </a>
                  ) : (
                    <div className="position-relative">
                      <div
                        id="user-menu-btn"
                        className="user-menu-btn d-flex align-items-center cursor-pointer"
                        onClick={() => {
                          if (typeof window !== 'undefined') {
                            setShowUserMenu(!showUserMenu);
                          }
                        }}
                      >
                        <i className="far fa-user-circle fz16 me-2" />
                        <span className="d-none d-xl-block">
                          {user?.firstName || t('myAccount')}
                        </span>
                      </div>

                      {showUserMenu && (
                        <div
                          id="user-dropdown"
                          className="user-dropdown position-absolute bg-white rounded shadow-sm py-2"
                          style={{
                            top: "100%",
                            right: 0,
                            minWidth: "200px",
                            zIndex: 1000,
                          }}
                        >
                          <div className="border-bottom">
                            <div className="fw-bold">
                              {user?.firstName} {user?.lastName}
                            </div>
                            <small className="text-muted">{user?.email}</small>
                          </div>
                          {isAuthenticated && (!user?.adminAgency && (user?.userType == "USER")) && (
                            <Link
                              href="/user/profile"
                              className="dropdown-item d-flex align-items-center px-3 py-2 hover-bg-light"
                            >
                              <i className="far fa-user me-2"></i>
                              {t('my_profile')}
                            </Link>
                          )}
                          <button
                            onClick={handleLogout}
                            className="dropdown-item d-flex align-items-center px-3 py-2 hover-bg-light text-danger"
                          >
                            <i className="far fa-sign-out me-2"></i>
                            {t('logout')}
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {isAuthenticated && (user?.adminAgency || (user?.userType == "AGENT")) && (
                    <Link
                      className="ud-btn btn-white add-property bdrs60 mx-2 mx-xl-4"
                      href="/dashboard-home"
                    >
                      {t('dashboard')}
                      <i className="fal fa-arrow-right-long" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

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
    </>
  );
};

export default dynamic(() => Promise.resolve(DefaultHeader), {
  ssr: false
});