"use client";

import useAuthStore from "@/services/auth.service";
import React, { useEffect, useState } from "react";

const PersonalInfo = () => {
  const { user } = useAuthStore();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    userType: "",
    agency: null as any,
    about: "",
  });

  useEffect(() => {
    if (user) {
      console.log("Loading user data:", user);
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        contact: user.contact || "",
        userType: user?.userType || "",
        agency: user.agency || null,
        about: "", // Pas encore disponible dans l'API
      });
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted with data:", formData);
    // L'API de mise à jour n'est pas encore disponible
  };

  return (
    <form className="form-style1" onSubmit={handleSubmit}>
      <div className="row">
        <div className="col-sm-6 col-xl-4">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Prénom
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Votre prénom"
              value={formData.firstName}
              readOnly
            />
          </div>
        </div>

        <div className="col-sm-6 col-xl-4">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">Nom</label>
            <input
              type="text"
              className="form-control"
              placeholder="Votre nom"
              value={formData.lastName}
              readOnly
            />
          </div>
        </div>

        <div className="col-sm-6 col-xl-4">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Votre email"
              value={formData.email}
              readOnly
            />
          </div>
        </div>

        <div className="col-sm-6 col-xl-4">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Téléphone
            </label>
            <input
              type="tel"
              className="form-control"
              placeholder="Votre numéro"
              value={formData.contact}
              readOnly
            />
          </div>
        </div>

        <div className="col-sm-6 col-xl-4">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Type d&apos;utilisateur
            </label>
            <input
              type="text"
              className="form-control"
              value={
                formData.userType === "AGENT"
                  ? "Agent Immobilier"
                  : "Utilisateur"
              }
              readOnly
            />
          </div>
        </div>

        {formData.agency && (
          <>
            <div className="col-sm-6 col-xl-4">
              <div className="mb20">
                <label className="heading-color ff-heading fw600 mb10">
                  Agence
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.agency.title || ""}
                  readOnly
                />
              </div>
            </div>

            <div className="col-xl-12">
              <div className="mb20">
                <label className="heading-color ff-heading fw600 mb10">
                  Description de l&lsquo;agence
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.agency.description || ""}
                  readOnly
                />
              </div>
            </div>
          </>
        )}

        <div className="col-md-12">
          <div className="mb10">
            <label className="heading-color ff-heading fw600 mb10">
              À propos
            </label>
            <textarea
              cols={30}
              rows={4}
              placeholder="Cette fonctionnalité sera bientôt disponible"
              value={formData.about}
              readOnly
            />
          </div>
        </div>

        <div className="col-md-12">
          <div className="text-end">
            <button type="submit" className="ud-btn btn-dark" disabled>
              Mise à jour prochainement
              <i className="fal fa-arrow-right-long" />
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PersonalInfo;
