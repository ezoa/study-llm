"use client";

import SignIn from "./SignIn";
import SignUp from "./SignUp";
import { useState } from "react";
import { useTranslations } from 'next-intl';

const LoginSignupModal = () => {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [activeTab, setActiveTab] = useState('signin');
  const t = useTranslations('common');
  const tAuth = useTranslations('auth');

  const handleSignupSuccess = () => {
    setActiveTab('signin');
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 5000);
  };

  return (
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title">
          {t('welcome')}
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
          aria-label="Close"
        />
      </div>

      <div className="modal-body" style={{ padding: window.innerWidth <= 768 ? '12px' : '' }}>
        <div className="log-reg-form">
          <div className="navtab-style2">
            <nav>
              <div className="nav nav-tabs mb20">
                <button
                  className={`nav-link fw600 ${activeTab === 'signin' ? 'active' : ''}`}
                  onClick={() => setActiveTab('signin')}
                  type="button"
                >
                  {t('login')}
                </button>
                <button
                  className={`nav-link fw600 ${activeTab === 'signup' ? 'active' : ''}`}
                  onClick={() => setActiveTab('signup')}
                  type="button"
                >
                  {t('register')}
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

export default LoginSignupModal;