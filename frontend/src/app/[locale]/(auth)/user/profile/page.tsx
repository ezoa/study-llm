"use client";

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import useAuthStore from '@/services/auth.service';
import ProfileSection from '@/components/auth/user/profile';
import SecuritySection from '@/components/auth/user/security';
import FavoritesSection from '@/components/auth/user/wishlist';
import BookingsSection from '@/components/auth/user/reservation';
import VisitsSection from '@/components/auth/user/visite';
import DefaultHeader from '@/components/common/DefaultHeader';
import MobileMenu from '@/components/common/mobile-menu';
import TopStateBlock from '@/components/property/dashboard/dashboard-home/TopStateBlock';
import Stats from '@/components/auth/user/Stats';

const LoadingSpinner = () => (
  <div className="dashboard_content_wrapper">
    <div className="dashboard_main_content bg-light d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Chargement...</p>
      </div>
    </div>
  </div>
);

// Composant pour le contenu principal qui utilise useSearchParams
const DashboardContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, logout } = useAuthStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    {
      id: 'dashboard',
      title: 'Tableau de bord',
      icon: 'far fa-user',
      component: Stats
    },
    // {
    //   id: 'security',
    //   title: 'Sécurité',
    //   icon: 'far fa-shield-check',
    //   component: SecuritySection
    // },
    // {
    //   id: 'favorites',
    //   title: 'Mes Favoris',
    //   icon: 'far fa-heart',
    //   component: FavoritesSection
    // },
    {
      id: 'bookings',
      title: 'Mes Réservations',
      icon: 'far fa-calendar-check',
      component: BookingsSection
    },
    {
      id: 'visits',
      title: 'Mes Visites',
      icon: 'far fa-home',
      component: VisitsSection
    },
    {
      id: 'profile',
      title: 'Mon Profil',
      icon: 'far fa-user',
      component: ProfileSection
    },
  ];

  const activeTab = searchParams.get('tab') || 'dashboard';
  const isValidTab = menuItems.some(item => item.id === activeTab);

  const setActiveTab = (tabId) => {
    const url = new URL(window.location.href);
    url.searchParams.set('tab', tabId);
    router.push(url.pathname + url.search);
    
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    if (!isValidTab) {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', 'dashboard');
      router.push(url.pathname + url.search);
    }
  }, [isValidTab, router]);

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const renderActiveSection = () => {
    const activeMenuItem = menuItems.find(item => item.id === activeTab);
    if (!activeMenuItem) return null;
    
    const Component = activeMenuItem.component;
    return <Component />;
  };

  return (
    <div className="dashboard_content_wrapper">
      <div className="dashboard_header d-md-none bg-white py-3 px-3 border-bottom">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">
            {menuItems.find(item => item.id === activeTab)?.title || 'Menu'}
          </h5>
          <button 
            className="btn btn-link text-dark" 
            onClick={toggleSidebar}
          >
            <i className={`far ${isSidebarOpen ? 'fa-times' : 'fa-bars'} fs-5`}></i>
          </button>
        </div>
      </div>

      <div className={`dashboard_sidebar ${isSidebarOpen ? 'show' : ''}`}>
        <div className="dashboard_sidebar_header p-4 text-center border-bottom">
          <div className="user_avatar mb-3">
            <img 
              src=""
              alt="Profile" 
              className="rounded-circle"
              style={{ width: '80px', height: '80px', objectFit: 'cover' }}
            />
          </div>
          <h5 className="mb-0">{user?.firstName} {user?.lastName}</h5>
          <p className="text-muted small mb-0">{user?.email}</p>
        </div>

        <div className="dashboard_sidebar_list p-0">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`d-flex align-items-center gap-3 w-100 py-3 px-4 border-0 bg-transparent ${
                activeTab === item.id ? 'active text-primary' : 'text-dark'
              }`}
            >
              <i className={`${item.icon} fs-5`}></i>
              <span>{item.title}</span>
              {activeTab === item.id && (
                <i className="far fa-chevron-right ms-auto"></i>
              )}
            </button>
          ))}

          <button
            onClick={handleLogout}
            className="d-flex align-items-center gap-3 w-100 py-3 px-4 border-0 bg-transparent text-danger mt-4"
          >
            <i className="far fa-power-off fs-5"></i>
            <span>Déconnexion</span>
          </button>
        </div>
      </div>

      <div className="dashboard_main_content bg-light">
        <div className="container py-4">
          <div className="d-none d-md-block mb-4">
            <h3 className="mb-0">
              {menuItems.find(item => item.id === activeTab)?.title}
            </h3>
          </div>

          {renderActiveSection()}
        </div>
      </div>

      <style jsx>{`
        .dashboard_content_wrapper {
          min-height: 100vh;
          display: flex;
        }

        .dashboard_sidebar {
          width: 280px;
          background: white;
          border-right: 1px solid #eee;
          flex-shrink: 0;
          position: fixed;
          height: 100vh;
          overflow-y: auto;
          z-index: 1000;
          transition: transform 0.3s ease;
        }

        .dashboard_sidebar button {
          transition: all 0.2s ease;
        }

        .dashboard_sidebar button:hover {
          background-color: #f8f9fa;
        }

        .dashboard_sidebar button.active {
          background-color: #f8f9fa;
          font-weight: 500;
        }

        .dashboard_main_content {
          flex-grow: 1;
          margin-left: 280px;
          min-height: 100vh;
        }

        @media (max-width: 767.98px) {
          .dashboard_sidebar {
            transform: translateX(-100%);
          }

          .dashboard_sidebar.show {
            transform: translateX(0);
          }

          .dashboard_main_content {
            margin-left: 0;
          }
        }
      `}</style>
    </div>
  );
};

// Composant principal qui enveloppe le contenu dans Suspense
const UserProfile = () => {
  return (
    <>
      <DefaultHeader />
      <MobileMenu />
      
      <Suspense fallback={<LoadingSpinner />}>
        <DashboardContent />
      </Suspense>
    </>
  );
};

export default UserProfile;