"use client";

import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useApi } from '@/lib/api-client';
import useAuthStore from '@/services/auth.service';

const SecuritySection = () => {
  const api = useApi();
  const { user } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false,
  });

  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Vérification de la force du mot de passe
  const checkPasswordStrength = (password: string) => {
    let strength = 0;
    let feedback = [];

    if (password.length >= 8) {
      strength += 1;
    } else {
      feedback.push("8 caractères minimum");
    }

    if (/[A-Z]/.test(password)) {
      strength += 1;
    } else {
      feedback.push("Une majuscule");
    }

    if (/[a-z]/.test(password)) {
      strength += 1;
    } else {
      feedback.push("Une minuscule");
    }

    if (/[0-9]/.test(password)) {
      strength += 1;
    } else {
      feedback.push("Un chiffre");
    }

    if (/[^A-Za-z0-9]/.test(password)) {
      strength += 1;
    } else {
      feedback.push("Un caractère spécial");
    }

    return {
      score: strength,
      feedback: feedback,
      label: ['Très faible', 'Faible', 'Moyen', 'Fort', 'Très fort'][strength - 1] || 'Très faible',
      color: ['#dc3545', '#ffc107', '#fd7e14', '#20c997', '#198754'][strength - 1] || '#dc3545'
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation avancée du mot de passe
    const passwordStrength = checkPasswordStrength(formData.newPassword);
    if (passwordStrength.score < 3) {
      toast.error('Le mot de passe est trop faible. ' + passwordStrength.feedback.join(', '));
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('Les mots de passe ne correspondent pas');
      return;
    }

    setLoading(true);
    try {
      await api.put(`/users/${user?.id}/password`, {
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword,
      });
      
      toast.success('Mot de passe mis à jour avec succès');
      setFormData({
        oldPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
      setIsEditing(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de la mise à jour du mot de passe');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const passwordStrength = formData.newPassword ? checkPasswordStrength(formData.newPassword) : null;

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
        <div>
          <h5 className="mb-0">Sécurité du compte</h5>
          <p className="text-muted small mb-0">Gérez la sécurité de votre compte</p>
        </div>
        {/* {!isEditing && (
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => setIsEditing(true)}
          >
            <i className="far fa-lock me-2"></i>
            <span className="d-none d-lg-block">Changer le mot de passe</span>
            <span className="d-block d-lg-none">Modifier</span>
          </button>
        )} */}
      </div>

      <div className="card-body p-4">
        {!isEditing ? (
          <div className="security-info">
            <div className="row">
              <div className="col-md-6 mb-3">
                <div className="info-card p-3 bg-light rounded">
                  <div className="d-flex align-items-center mb-2">
                    <i className="far fa-shield-check text-success me-2"></i>
                    <h6 className="mb-0">Mot de passe</h6>
                  </div>
                  <p className="text-muted mb-0 small">
                    Dernière modification : <strong>Il y a 3 mois</strong>
                  </p>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="info-card p-3 bg-light rounded">
                  <div className="d-flex align-items-center mb-2">
                    <i className="far fa-user-shield text-primary me-2"></i>
                    <h6 className="mb-0">Double authentification</h6>
                  </div>
                  <p className="text-muted mb-0 small">
                    Statut : <span className="text-danger">Non activé</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="password-form">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                {/* Ancien mot de passe */}
                <div className="mb-4">
                  <label className="form-label">Mot de passe actuel</label>
                  <div className="input-group">
                    <input
                      type={showPasswords.old ? "text" : "password"}
                      className="form-control"
                      name="oldPassword"
                      value={formData.oldPassword}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPasswords(prev => ({ ...prev, old: !prev.old }))}
                    >
                      <i className={`far ${showPasswords.old ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                  </div>
                </div>

                {/* Nouveau mot de passe */}
                <div className="mb-4">
                  <label className="form-label">Nouveau mot de passe</label>
                  <div className="input-group">
                    <input
                      type={showPasswords.new ? "text" : "password"}
                      className="form-control"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPasswords(prev => ({ ...prev, new: !prev.new }))}
                    >
                      <i className={`far ${showPasswords.new ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                  </div>
                  {passwordStrength && (
                    <div className="mt-2">
                      <div className="password-strength-bar">
                        {[...Array(5)].map((_, index) => (
                          <div
                            key={index}
                            className="strength-segment"
                            style={{
                              backgroundColor: index < passwordStrength.score ? passwordStrength.color : '#e9ecef'
                            }}
                          ></div>
                        ))}
                      </div>
                      <small className="strength-text" style={{ color: passwordStrength.color }}>
                        Force du mot de passe : {passwordStrength.label}
                      </small>
                      {passwordStrength.feedback.length > 0 && (
                        <div className="mt-1">
                          <small className="text-muted">
                            Requis : {passwordStrength.feedback.join(', ')}
                          </small>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Confirmation du nouveau mot de passe */}
                <div className="mb-4">
                  <label className="form-label">Confirmation du mot de passe</label>
                  <div className="input-group">
                    <input
                      type={showPasswords.confirm ? "text" : "password"}
                      className="form-control"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowPasswords(prev => ({ ...prev, confirm: !prev.confirm }))}
                    >
                      <i className={`far ${showPasswords.confirm ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                  </div>
                </div>

                {/* Boutons d'action */}
                <div className="d-flex gap-2 justify-content-end">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={() => {
                      setFormData({
                        oldPassword: '',
                        newPassword: '',
                        confirmPassword: '',
                      });
                      setIsEditing(false);
                    }}
                    disabled={loading}
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span 
                          className="spinner-border spinner-border-sm me-2" 
                          role="status" 
                          aria-hidden="true"
                        ></span>
                        Mise à jour...
                      </>
                    ) : (
                      'Modifier le mot de passe'
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>

      <style jsx>{`
        .password-strength-bar {
          display: flex;
          gap: 4px;
          margin-bottom: 4px;
        }

        .strength-segment {
          height: 4px;
          flex: 1;
          border-radius: 2px;
          transition: background-color 0.3s ease;
        }

        .strength-text {
          font-size: 0.875rem;
          font-weight: 500;
        }

        .info-card {
          height: 100%;
          transition: transform 0.3s ease;
        }

        .info-card:hover {
          transform: translateY(-2px);
        }

        .form-control {
          height: 45px;
          border-color: #e9ecef;
        }

        .form-control:focus {
          border-color: #eb6753;
          box-shadow: 0 0 0 0.2rem rgba(235, 103, 83, 0.25);
        }

        .btn-primary {
          background-color: #eb6753;
          border-color: #eb6753;
        }

        .btn-primary:hover {
          background-color: #d65a47;
          border-color: #d65a47;
        }

        .btn-outline-primary {
          color: #eb6753;
          border-color: #eb6753;
        }

        .btn-outline-primary:hover {
          background-color: #eb6753;
          border-color: #eb6753;
          color: white;
        }
      `}</style>
    </div>
  );
};

export default SecuritySection;