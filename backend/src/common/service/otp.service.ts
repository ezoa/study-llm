import { Injectable, Logger } from '@nestjs/common';
import { generateOTP } from '../helper/functions.helper';

export interface OtpData {
  email: string;
  otp: string;
  expiresAt: Date;
  attempts: number;
  maxAttempts: number;
}

@Injectable()
export class OtpService {
  private readonly logger = new Logger(OtpService.name);
  private readonly otpStore = new Map<string, OtpData>();
  private readonly OTP_EXPIRY_MINUTES = 10; // OTP expire après 10 minutes
  private readonly MAX_ATTEMPTS = 3; // Maximum 3 tentatives

  /**
   * Génère un OTP de 6 chiffres et l'associe à un email
   */
  generateOtp(email: string): string {
    this.logger.log(`Génération d'OTP pour l'email: ${email}`);
    
    // Supprimer l'ancien OTP s'il existe
    this.otpStore.delete(email);
    
    // Générer un nouveau OTP de 6 chiffres
    const otp = generateOTP(6);
    
    // Calculer la date d'expiration
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + this.OTP_EXPIRY_MINUTES);
    
    // Stocker l'OTP
    const otpData: OtpData = {
      email,
      otp,
      expiresAt,
      attempts: 0,
      maxAttempts: this.MAX_ATTEMPTS,
    };
    
    this.otpStore.set(email, otpData);
    
    this.logger.debug(`OTP généré: ${otp} pour ${email}, expire à ${expiresAt}`);
    
    return otp;
  }

  /**
   * Valide un OTP pour un email donné
   */
  validateOtp(email: string, otp: string): { valid: boolean; message?: string } {
    this.logger.log(`Validation d'OTP pour l'email: ${email}`);
    
    const otpData = this.otpStore.get(email);
    
    if (!otpData) {
      this.logger.warn(`Aucun OTP trouvé pour l'email: ${email}`);
      return { valid: false, message: 'Aucun OTP trouvé pour cet email' };
    }
    
    // Vérifier si l'OTP a expiré
    if (new Date() > otpData.expiresAt) {
      this.logger.warn(`OTP expiré pour l'email: ${email}`);
      this.otpStore.delete(email);
      return { valid: false, message: 'OTP expiré' };
    }
    
    // Vérifier le nombre de tentatives
    if (otpData.attempts >= otpData.maxAttempts) {
      this.logger.warn(`Nombre maximum de tentatives atteint pour l'email: ${email}`);
      this.otpStore.delete(email);
      return { valid: false, message: 'Nombre maximum de tentatives atteint' };
    }
    
    // Incrémenter le nombre de tentatives
    otpData.attempts++;
    
    // Vérifier si l'OTP correspond
    if (otpData.otp !== otp) {
      this.logger.warn(`OTP incorrect pour l'email: ${email}, tentative ${otpData.attempts}`);
      return { valid: false, message: 'OTP incorrect' };
    }
    
    // OTP valide, le supprimer du store
    this.logger.log(`OTP validé avec succès pour l'email: ${email}`);
    this.otpStore.delete(email);
    
    return { valid: true };
  }

  /**
   * Vérifie si un OTP existe pour un email donné
   */
  hasOtp(email: string): boolean {
    return this.otpStore.has(email);
  }

  /**
   * Supprime un OTP pour un email donné
   */
  removeOtp(email: string): void {
    this.logger.log(`Suppression d'OTP pour l'email: ${email}`);
    this.otpStore.delete(email);
  }

  /**
   * Nettoie les OTP expirés
   */
  cleanupExpiredOtps(): void {
    const now = new Date();
    let cleanedCount = 0;
    
    for (const [email, otpData] of this.otpStore.entries()) {
      if (now > otpData.expiresAt) {
        this.otpStore.delete(email);
        cleanedCount++;
      }
    }
    
    if (cleanedCount > 0) {
      this.logger.log(`Nettoyage de ${cleanedCount} OTP expirés`);
    }
  }

  /**
   * Obtient les statistiques des OTP
   */
  getStats(): { totalOtps: number; expiredOtps: number } {
    const now = new Date();
    let expiredCount = 0;
    
    for (const otpData of this.otpStore.values()) {
      if (now > otpData.expiresAt) {
        expiredCount++;
      }
    }
    
    return {
      totalOtps: this.otpStore.size,
      expiredOtps: expiredCount,
    };
  }
}
