import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MailerService } from '../mailer/service/mailer.service';

export interface EmailData {
  to: string;
  subject: string;
  htmlContent: string;
  textContent?: string;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(private readonly configService: ConfigService, private readonly mailerService: MailerService) {}

  /**
   * Envoie un email OTP
   */
  async sendOtpEmail(email: string, otp: string, userName: string): Promise<boolean> {
    this.logger.log(`Envoi d'email OTP à: ${email}`);

    try {
      await this.mailerService.sendMail(email, 'Code de vérification Baracah', this.generateOtpTextEmail(otp, userName), this.generateOtpHtmlEmail(otp, userName));
      
      this.logger.log(`Email OTP envoyé avec succès à: ${email}`);
      return true;
    } catch (error) {
      this.logger.error(`Erreur lors de l'envoi de l'email OTP à ${email}:`, error);
      return false;
    }
  }

  /**
   * Génère le contenu HTML de l'email OTP
   */
  private generateOtpHtmlEmail(otp: string, userName: string): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Code de vérification Baracah</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            padding: 40px;
          }
          .header {
            text-align: center;
            margin-bottom: 30px;
          }
          .logo {
            color: #2c3e50;
            font-size: 24px;
            font-weight: bold;
          }
          .otp-code {
            background-color: #ecf0f1;
            padding: 20px;
            text-align: center;
            border-radius: 8px;
            margin: 30px 0;
            font-size: 32px;
            font-weight: bold;
            letter-spacing: 8px;
            color: #2c3e50;
            font-family: monospace;
          }
          .warning {
            background-color: #fff3cd;
            border: 1px solid #ffeaa7;
            padding: 15px;
            border-radius: 5px;
            margin: 20px 0;
            color: #856404;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            color: #7f8c8d;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="logo">Baracah</div>
          </div>
          
          <h2>Bonjour ${userName},</h2>
          
          <p>Vous avez demandé un code de vérification pour accéder à votre compte Baracah.</p>
          
          <p>Voici votre code de vérification :</p>
          
          <div class="otp-code">${otp}</div>
          
          <div class="warning">
            <strong>⚠️ Important :</strong>
            <ul>
              <li>Ce code expire dans 10 minutes</li>
              <li>Ne partagez jamais ce code avec qui que ce soit</li>
              <li>Si vous n'avez pas demandé ce code, ignorez cet email</li>
            </ul>
          </div>
          
          <p>Si vous n'avez pas demandé ce code, veuillez ignorer cet email ou contacter notre support.</p>
          
          <p>Cordialement,<br>L'équipe Baracah</p>
          
          <div class="footer">
            <p>Cet email a été envoyé automatiquement, merci de ne pas y répondre.</p>
            <p>Baracah - Votre partenaire immobilier de confiance</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Génère le contenu texte de l'email OTP
   */
  private generateOtpTextEmail(otp: string, userName: string): string {
    return `
      Code de vérification Baracah
      
      Bonjour ${userName},
      
      Vous avez demandé un code de vérification pour accéder à votre compte Baracah.
      
      Voici votre code de vérification : ${otp}
      
      ⚠️ Important :
      - Ce code expire dans 10 minutes
      - Ne partagez jamais ce code avec qui que ce soit
      - Si vous n'avez pas demandé ce code, ignorez cet email
      
      Si vous n'avez pas demandé ce code, veuillez ignorer cet email ou contacter notre support.
      
      Cordialement,
      L'équipe Baracah
      
      ---
      Cet email a été envoyé automatiquement, merci de ne pas y répondre.
      Baracah - Votre partenaire immobilier de confiance
    `;
  }

}
