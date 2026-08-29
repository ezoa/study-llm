"use client";

import React, { useState } from "react";

const ChangePasswordForm = () => {
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [validationErrors, setValidationErrors] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Réinitialiser l'erreur lors de la saisie
    setValidationErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const errors = {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    };

    if (formData.newPassword.length < 8) {
      errors.newPassword =
        "Le mot de passe doit contenir au moins 8 caractères";
    }

    if (formData.newPassword !== formData.confirmPassword) {
      errors.confirmPassword = "Les mots de passe ne correspondent pas";
    }

    setValidationErrors(errors);
    return !Object.values(errors).some((error) => error !== "");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    console.log("API de changement de mot de passe non disponible");
    // En attendant l'API
    alert(
      "La fonctionnalité de changement de mot de passe sera bientôt disponible"
    );
  };

  return (
    <form className="form-style1" onSubmit={handleSubmit}>
      <div className="row">
        <div className="col-sm-6 col-xl-4">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Ancien mot de passe
            </label>
            <input
              type="password"
              name="oldPassword"
              className="form-control"
              placeholder="Entrez votre mot de passe actuel"
              value={formData.oldPassword}
              onChange={handleChange}
              required
            />
            {validationErrors.oldPassword && (
              <div className="text-danger fs-14 mt-1">
                {validationErrors.oldPassword}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-sm-6 col-xl-4">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Nouveau mot de passe
            </label>
            <input
              type="password"
              name="newPassword"
              className="form-control"
              placeholder="Entrez votre nouveau mot de passe"
              value={formData.newPassword}
              onChange={handleChange}
              required
            />
            {validationErrors.newPassword && (
              <div className="text-danger fs-14 mt-1">
                {validationErrors.newPassword}
              </div>
            )}
          </div>
        </div>

        <div className="col-sm-6 col-xl-4">
          <div className="mb20">
            <label className="heading-color ff-heading fw600 mb10">
              Confirmer le nouveau mot de passe
            </label>
            <input
              type="password"
              name="confirmPassword"
              className="form-control"
              placeholder="Confirmez votre nouveau mot de passe"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            {validationErrors.confirmPassword && (
              <div className="text-danger fs-14 mt-1">
                {validationErrors.confirmPassword}
              </div>
            )}
          </div>
        </div>

        <div className="col-md-12">
          <div className="text-end">
            <button type="submit" className="ud-btn btn-dark" disabled>
              Fonctionnalité à venir
              <i className="fal fa-arrow-right-long" />
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default ChangePasswordForm;
