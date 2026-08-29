"use client";

import SignIn from "@/components/common/login-signup-modal/SignIn";
import SignUp from "@/components/common/login-signup-modal/SignUp";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import useAuthStore from "@/services/auth.service";

const LoginsScreen = () => {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [activeTab, setActiveTab] = useState('signin');
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    if (isAuthenticated) {
      // Récupérer l'URL précédente depuis le localStorage ou l'URL de référence
      const previousPath = 
        localStorage.getItem('previousPath') || 
        (typeof document !== 'undefined' ? document.referrer : '/');
      
      // Nettoyer le localStorage
      localStorage.removeItem('previousPath');
      
      // Rediriger vers la page précédente ou l'accueil si non disponible
      const redirectUrl = previousPath ? new URL(previousPath).pathname : '/';
      
      // Utiliser replace au lieu de push pour éviter le retour arrière
      router.replace(redirectUrl);
    } else {
      // Si on arrive sur cette page, stocker l'URL actuelle pour y revenir après connexion
      if (typeof window !== 'undefined') {
        const referrer = document.referrer;
        if (referrer && !referrer.includes('/login') && !referrer.includes('/register')) {
          localStorage.setItem('previousPath', referrer);
        }
      }
    }
  }, [isAuthenticated, router]);

  const handleSignupSuccess = () => {
    setActiveTab('signin'); 
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 5000);
  };

  if (isAuthenticated) {
    // Afficher un indicateur de chargement pendant la redirection
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Redirection en cours...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title">
          Welcome to Baracah
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
          aria-label="Close"
        />
      </div>

      <div className="modal-body" style={{ padding: typeof window !== 'undefined' && window.innerWidth <= 768 ? '12px' : '' }}>
        <div className="log-reg-form">
          <div className="navtab-style2">
            <nav>
              <div className="nav nav-tabs mb20">
                <button
                  className={`nav-link fw600 ${activeTab === 'signin' ? 'active' : ''}`}
                  onClick={() => setActiveTab('signin')}
                  type="button"
                >
                  Sign In
                </button>
                <button
                  className={`nav-link fw600 ${activeTab === 'signup' ? 'active' : ''}`}
                  onClick={() => setActiveTab('signup')}
                  type="button"
                >
                  New Account
                </button>
              </div>
            </nav>

            <div className="tab-content">
              <div className={`tab-pane fade ${activeTab === 'signin' ? 'show active' : ''} fz15`}>
                {showSuccessMessage && (
                  <div className="alert alert-success alert-dismissible fade show mb25">
                    Votre compte a été créé avec succès ! Vous pouvez maintenant vous connecter.
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setShowSuccessMessage(false)}
                      aria-label="Close"
                    />
                  </div>
                )}
                <SignIn />
              </div>

              <div className={`tab-pane fade ${activeTab === 'signup' ? 'show active' : ''} fz15`}>
                <SignUp onSignupSuccess={handleSignupSuccess} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginsScreen;