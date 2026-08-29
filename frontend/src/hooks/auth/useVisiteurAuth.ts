import { useState } from 'react';
import { registerVisiteur, verifyOtpVisiteur, loginVisiteur, verifyOtpLoginVisiteur } from '@/service/visiteur-auth.service';
import { ICreateVisiteur, LoginDto, OtpDto, AuthResponse, LoginResponse } from '@/types/user';

export const useVisiteurAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = async (visiteurData: ICreateVisiteur): Promise<AuthResponse | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await registerVisiteur(visiteurData);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de l\'inscription');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de l\'inscription');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async (otpData: OtpDto): Promise<LoginResponse | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await verifyOtpVisiteur(otpData);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la vérification OTP');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la vérification OTP');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const login = async (loginData: LoginDto): Promise<AuthResponse | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await loginVisiteur(loginData);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la connexion');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la connexion');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const verifyOtpLogin = async (otpData: OtpDto): Promise<LoginResponse | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await verifyOtpLoginVisiteur(otpData);
      if (response.success) {
        return response.data;
      } else {
        setError(response.errorMessage || 'Erreur lors de la vérification OTP');
        return null;
      }
    } catch (err) {
      setError('Erreur lors de la vérification OTP');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    register,
    verifyOtp,
    login,
    verifyOtpLogin,
    loading,
    error,
    clearError: () => setError(null)
  };
};
