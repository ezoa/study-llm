"use client";

import { useState } from "react";
import useAuthStore from "@/services/auth.service";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from 'next-intl';

const SignIn = () => {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    contact: "",
    password: "",
    rememberMe: false,
  });

  const t = useTranslations('auth');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
  
    try {
      await login(formData.contact, formData.password);
      // router.refresh();
      window.location.reload()
    } catch (error: any) {
      console.error("Login error:", error);
      setError(error.response?.data?.message || t('login_error'));
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <form className="form-style1" onSubmit={handleSubmit}>
      {error && (
        <div className="alert alert-danger alert-dismissible fade show mb25" role="alert">
          {error}
          <button 
            type="button" 
            className="btn-close" 
            onClick={() => setError(null)}
            aria-label="Close"
          ></button>
        </div>
      )}

      <div className="mb25">
        <label className="form-label fw600 dark-color">
          {t('phone_number')}
        </label>
        <div className="input-group">
          <input
            type="tel"
            name="contact"
            className="form-control"
            placeholder={t('phone_placeholder')}
            value={formData.contact}
            onChange={handleChange}
            pattern="^0[1-9][0-9]{8}$"
            title={t('phone_validation')}
            required
          />
        </div>
        <small className="text-muted">{t('phone_format')}</small>
      </div>

      <div className="mb15">
        <label className="form-label fw600 dark-color">{t('password')}</label>
        <div className="input-group">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            className="form-control"
            placeholder={t('password_placeholder')}
            value={formData.password}
            onChange={handleChange}
            required
          />
          <span 
            className="input-group-text cursor-pointer"
            onClick={togglePasswordVisibility}
          >
            <i className={`far ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
          </span>
        </div>
      </div>

      <div className="checkbox-style1 d-block d-sm-flex align-items-center justify-content-between mb10">
        <label className="custom_checkbox fz14 ff-heading">
          {t('remember_me')}
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleChange}
          />
          <span className="checkmark" />
        </label>
      </div>

      <div className="d-grid mb20">
        <button className="ud-btn btn-thm" type="submit" disabled={loading}>
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              {t('logging_in')}
            </>
          ) : (
            <>
              {t('login')} <i className="fal fa-arrow-right-long" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default SignIn;