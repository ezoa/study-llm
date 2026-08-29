"use client";

import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { useApi } from '@/lib/api-client';
import useAuthStore from '@/services/auth.service';
import Image from 'next/image';

const ProfileSection = () => {
  const { user } = useAuthStore();
  const api = useApi();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    contact: user?.contact || '',
    avatar: 'https://www.pngitem.com/pimgs/m/20-203432_profile-icon-png-image-free-download-searchpng-ville.png',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.put(`/users/${user?.id}`, formData);
      // updateUser(response);
      toast.success('Profil mis à jour avec succès');
      setIsEditing(false);
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
      toast.error('Erreur lors de la mise à jour du profil');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCancel = () => {
    setFormData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      contact: user?.contact || '',
      avatar: 'https://www.pngitem.com/pimgs/m/20-203432_profile-icon-png-image-free-download-searchpng-ville.png',
    });
    setIsEditing(false);
  };

  return (
    <div className="profile-section card border-0 shadow-sm">
      <div className="card-header bg-white py-3 border-0 d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Profil Utilisateur</h5>
        {/* {!isEditing && (
          <button
            type="button"
            className="btn btn-outline-primary btn-sm"
            onClick={() => setIsEditing(true)}
          >
            <i className="far fa-edit me-2"></i>
            Modifier le profil
          </button>
        )} */}
      </div>

      <div className="card-body">
        <div className="row">
          {/* Photo de profil */}
          <div className="col-md-3 text-center mb-4 mb-md-0">
            <div className="profile-avatar-container">
              <div className="position-relative d-inline-block">
                <img
                  src={formData.avatar}
                  alt="Photo de profil"
                  className="rounded-circle profile-avatar"
                />
                {isEditing && (
                  <button
                    type="button"
                    className="btn btn-sm btn-primary position-absolute bottom-0 end-0 rounded-circle upload-btn"
                  >
                    <i className="far fa-camera"></i>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Informations utilisateur / Formulaire */}
          <div className="col-md-9">
            {!isEditing ? (
              <div className="user-info">
                <div className="row mb-4">
                  <div className="col-md-6 mb-3">
                    <div className="info-group">
                      <label className="text-muted mb-1">Prénom</label>
                      <p className="info-value">{user?.firstName}</p>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="info-group">
                      <label className="text-muted mb-1">Nom</label>
                      <p className="info-value">{user?.lastName}</p>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="info-group">
                      <label className="text-muted mb-1">Email</label>
                      <p className="info-value">{user?.email}</p>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="info-group">
                      <label className="text-muted mb-1">Téléphone</label>
                      <p className="info-value">{user?.contact}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="info-group">
                      <label className="text-muted mb-1">Type de compte</label>
                      <p className="info-value">
                        <span className="badge bg-primary">{user?.userType}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label">Prénom</label>
                      <input
                        type="text"
                        className="form-control"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label">Nom</label>
                      <input
                        type="text"
                        className="form-control"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <label className="form-label">Téléphone</label>
                      <input
                        type="tel"
                        className="form-control"
                        name="contact"
                        value={formData.contact}
                        onChange={handleChange}
                        pattern="^0[1-9][0-9]{8}$"
                        title="Veuillez entrer un numéro de téléphone valide (10 chiffres commençant par 0)"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-12 mt-4">
                    <div className="d-flex gap-2 justify-content-end">
                      <button
                        type="button"
                        className="btn btn-light"
                        onClick={handleCancel}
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
                          'Enregistrer les modifications'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .profile-section {
          background: #fff;
        }

        .profile-avatar {
          width: 150px;
          height: 150px;
          object-fit: cover;
          border: 4px solid #fff;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .upload-btn {
          width: 32px;
          height: 32px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }

        .info-group {
          padding: 12px;
          background: #f8f9fa;
          border-radius: 8px;
          height: 100%;
        }

        .info-group label {
          font-size: 0.875rem;
          font-weight: 500;
        }

        .info-value {
          margin: 0;
          font-size: 1rem;
          color: #2d3436;
          font-weight: 500;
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

        .badge.bg-primary {
          background-color: #eb6753 !important;
        }
      `}</style>
    </div>
  );
};

export default ProfileSection;