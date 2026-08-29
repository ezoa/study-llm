"use client";
import Link from "next/link";
import ContactInfo from "./ContactInfo";
import ProSidebarContent from "./ProSidebarContent";
import Social from "./Social";
import Image from "next/image";
import useAuthStore from "@/services/auth.service";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useTranslations } from 'next-intl';
import LanguageSwitcher from '@/components/common/LanguageSwitcher';

const MobileMenu = () => {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const t = useTranslations('common');

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error);
    }
  };

  return (
    <div className="mobilie_header_nav stylehome1">
      <div className="mobile-menu">
        <div className="header innerpage-style">
          <div className="menu_and_widgets">
            <div className="mobile_menu_bar d-flex justify-content-between align-items-center">
              <a
                className="menubar"
                href="#"
                data-bs-toggle="offcanvas"
                data-bs-target="#mobileMenu"
                aria-controls="mobileMenu"
              >
                <Image
                  width={25}
                  height={9}
                  src="/images/mobile-dark-nav-icon.svg"
                  alt="mobile icon"
                />
              </a>
              <Link className="mobile_logo" href="/">
                <h4 className="">Baracah</h4>
              </Link>
              <div className="d-flex align-items-center">
                <LanguageSwitcher />
                {!isAuthenticated ? (
                  <a
                    href="#"
                    data-bs-toggle="modal"
                    data-bs-target="#loginSignupModal"
                  >
                    <span className="icon fz18 far fa-user-circle" />
                  </a>
                ) : (
                  <div className="position-relative">
                    <span
                      className="icon fz18 far fa-user-circle cursor-pointer"
                      onClick={() => setShowUserMenu(!showUserMenu)}
                    />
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
                        <div className="border-bottom">
                          <div className="fw-bold">
                            {user?.firstName} {user?.lastName}
                          </div>
                          {/* <small className="text-muted">{user?.email}</small> */}
                        </div>
                        <Link
                          href="/dashboard-home"
                          className="dropdown-item"
                        >
                          <i className="far fa-tachometer-alt me-2"></i>
                          {t('dashboard')}
                        </Link>
                        {/* <Link href="/profile" className="dropdown-item px-3 py-2">
                          <i className="far fa-user me-2"></i>
                          {t('my_profile')}
                        </Link> */}
                        {/* {user?.userType === "AGENT" && (
                          <Link
                            href="/properties"
                            className="dropdown-item px-3 py-2"
                          >
                            <i className="far fa-building me-2"></i>
                            {t('my_properties')}
                          </Link>
                        )} */}
                        <button
                          onClick={handleLogout}
                          className="dropdown-item px-3 py-2 text-danger"
                        >
                          <i className="far fa-sign-out me-2"></i>
                          {t('logout')}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="offcanvas offcanvas-start mobile_menu-canvas"
        tabIndex="-1"
        id="mobileMenu"
        aria-labelledby="mobileMenuLabel"
      >
        <div className="rightside-hidden-bar">
          <div className="hsidebar-header">
            <div
              className="sidebar-close-icon"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            >
              <span className="far fa-times"></span>
            </div>
            <h4 className="title">{t('welcome_to')} Baracah</h4>
          </div>

          <div className="hsidebar-content">
            <div className="hiddenbar_navbar_content">
              <ProSidebarContent />
              <div className="hiddenbar_footer position-relative bdrt1">
                <div className="row pt45 pb30 pl30">
                  <ContactInfo />
                </div>
                <div className="row pt30 pb30 bdrt1">
                  <div className="col-auto">
                    <div className="social-style-sidebar d-flex align-items-center pl30">
                      <h6 className="me-4 mb-0">{t('follow_us')}</h6>
                      <Social />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
