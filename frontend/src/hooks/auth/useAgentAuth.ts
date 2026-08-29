import { useState } from 'react';
import { registerAgent, verifyOtpAgent, loginAgent, verifyOtpLoginAgent } from '@/service/agent-auth.service';
import { ICreateAgent, LoginDto, OtpDto, AuthResponse, LoginResponse } from '@/types/user';

export const useAgentAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = async (agentData: ICreateAgent): Promise<AuthResponse | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await registerAgent(agentData);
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
      const response = await verifyOtpAgent(otpData);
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
      const response = await loginAgent(loginData);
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
      const response = await verifyOtpLoginAgent(otpData);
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
