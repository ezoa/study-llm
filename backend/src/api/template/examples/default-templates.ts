import { TemplateType, TemplateStatus } from '../model/template.model';

// Exemples de templates par défaut pour ProConnect
export const DEFAULT_TEMPLATES = [
  // ===== EMAILS DE BIENVENUE ET ONBOARDING =====
  
  {
    name: 'welcome-email-fr',
    subject: 'Bienvenue {{userName}} sur ProConnect !',
    title: 'Email de bienvenue',
    description: 'Email envoyé aux nouveaux utilisateurs',
    type: TemplateType.WELCOME_EMAIL,
    htmlContent: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Bienvenue sur ProConnect</title>
      </head>
      <body style="font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2c3e50; margin: 0;">ProConnect</h1>
          </div>
          
          <h2 style="color: #2c3e50;">Bonjour {{userName}} !</h2>
          
          <p>Bienvenue sur ProConnect, votre plateforme de confiance pour trouver votre logement idéal.</p>
          
          <p>Votre compte a été créé avec succès avec l'email : <strong>{{userEmail}}</strong></p>
          
          <div style="background-color: #ecf0f1; padding: 20px; border-radius: 8px; margin: 30px 0;">
            <h3 style="color: #2c3e50; margin-top: 0;">Prochaines étapes :</h3>
            <ul style="color: #34495e;">
              <li>Complétez votre profil personnel</li>
              <li>Explorez nos propriétés disponibles</li>
              <li>Prenez rendez-vous pour des visites</li>
              <li>Suivez vos réservations en temps réel</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="{{dashboardUrl}}" style="background-color: #3498db; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Accéder à mon compte</a>
          </div>
          
          <p>À bientôt sur ProConnect !</p>
          
          <hr style="border: none; border-top: 1px solid #ecf0f1; margin: 30px 0;">
          
          <p style="color: #7f8c8d; font-size: 12px; text-align: center;">
            Cet email a été envoyé automatiquement, merci de ne pas y répondre.<br>
            ProConnect - Votre partenaire immobilier de confiance
          </p>
        </div>
      </body>
      </html>
    `,
    textContent: `
      Bienvenue sur ProConnect !
      
      Bonjour {{userName}},
      
      Bienvenue sur ProConnect, votre plateforme de confiance pour trouver votre logement idéal.
      
      Votre compte a été créé avec succès avec l'email : {{userEmail}}
      
      Prochaines étapes :
      - Complétez votre profil personnel
      - Explorez nos propriétés disponibles
      - Prenez rendez-vous pour des visites
      - Suivez vos réservations en temps réel
      
      Accédez à votre compte : {{dashboardUrl}}
      
      À bientôt sur ProConnect !
      
      ---
      Cet email a été envoyé automatiquement, merci de ne pas y répondre.
      ProConnect - Votre partenaire immobilier de confiance
    `,
    variables: ['userName', 'userEmail', 'dashboardUrl'],
    categories: ['welcome', 'onboarding', 'user'],
    language: 'fr',
    isDefault: true,
    status: TemplateStatus.ACTIVE
  },

  // ===== EMAILS DE RÉSERVATION =====
  
  {
    name: 'reservation-confirmation-fr',
    subject: 'Confirmation de votre réservation - {{propertyName}}',
    title: 'Confirmation de réservation',
    description: 'Email de confirmation de réservation de visite',
    type: TemplateType.RESERVATION_CONFIRMATION,
    htmlContent: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Confirmation de réservation</title>
      </head>
      <body style="font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #27ae60; margin: 0;">✅ Réservation confirmée !</h1>
          </div>
          
          <h2 style="color: #2c3e50;">Bonjour {{userName}},</h2>
          
          <p>Votre demande de visite pour <strong>{{propertyName}}</strong> a été confirmée.</p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 30px 0; border-left: 4px solid #27ae60;">
            <h3 style="color: #2c3e50; margin-top: 0;">Détails de votre visite :</h3>
            <table style="width: 100%;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Date :</td>
                <td style="padding: 8px 0;">{{bookingDate}}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Heure :</td>
                <td style="padding: 8px 0;">{{bookingTime}}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Adresse :</td>
                <td style="padding: 8px 0;">{{propertyAddress}}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Agent :</td>
                <td style="padding: 8px 0;">{{agentName}}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold;">Référence :</td>
                <td style="padding: 8px 0; font-family: monospace;">{{bookingId}}</td>
              </tr>
            </table>
          </div>
          
          <p><strong>Important :</strong> Votre agent vous contactera dans les prochaines heures pour confirmer les derniers détails et vous donner rendez-vous sur place.</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="{{bookingUrl}}" style="background-color: #3498db; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Voir ma réservation</a>
          </div>
          
          <p>À bientôt !</p>
          
          <hr style="border: none; border-top: 1px solid #ecf0f1; margin: 30px 0;">
          
          <p style="color: #7f8c8d; font-size: 12px; text-align: center;">
            ProConnect - Votre partenaire immobilier de confiance
          </p>
        </div>
      </body>
      </html>
    `,
    textContent: `
      Confirmation de réservation
      
      Bonjour {{userName}},
      
      Votre demande de visite pour {{propertyName}} a été confirmée.
      
      Détails de votre visite :
      - Date : {{bookingDate}}
      - Heure : {{bookingTime}}
      - Adresse : {{propertyAddress}}
      - Agent : {{agentName}}
      - Référence : {{bookingId}}
      
      Important : Votre agent vous contactera dans les prochaines heures pour confirmer les derniers détails.
      
      Voir ma réservation : {{bookingUrl}}
      
      À bientôt !
      
      ---
      ProConnect - Votre partenaire immobilier de confiance
    `,
    variables: ['userName', 'propertyName', 'bookingDate', 'bookingTime', 'propertyAddress', 'agentName', 'bookingId', 'bookingUrl'],
    categories: ['booking', 'confirmation', 'visit'],
    language: 'fr',
    isDefault: true,
    status: TemplateStatus.ACTIVE
  },

  {
    name: 'reservation-cancellation-fr',
    subject: 'Annulation de votre réservation - {{propertyName}}',
    title: 'Annulation de réservation',
    description: 'Email d\'annulation de réservation',
    type: TemplateType.RESERVATION_CANCELLATION,
    htmlContent: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Annulation de réservation</title>
      </head>
      <body style="font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #e74c3c; margin: 0;">❌ Réservation annulée</h1>
          </div>
          
          <h2 style="color: #2c3e50;">Bonjour {{userName}},</h2>
          
          <p>Votre réservation pour <strong>{{propertyName}}</strong> a été annulée.</p>
          
          <div style="background-color: #fdf2f2; padding: 20px; border-radius: 8px; margin: 30px 0; border-left: 4px solid #e74c3c;">
            <h3 style="color: #2c3e50; margin-top: 0;">Détails de l'annulation :</h3>
            <p><strong>Raison :</strong> {{cancellationReason}}</p>
            <p><strong>Référence :</strong> {{bookingId}}</p>
            <p><strong>Date d'annulation :</strong> {{cancellationDate}}</p>
          </div>
          
          <p>Si vous souhaitez reprogrammer une visite, n'hésitez pas à nous contacter ou à consulter nos autres propriétés disponibles.</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="{{propertiesUrl}}" style="background-color: #3498db; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Voir nos propriétés</a>
          </div>
          
          <p>Merci de votre compréhension.</p>
          
          <hr style="border: none; border-top: 1px solid #ecf0f1; margin: 30px 0;">
          
          <p style="color: #7f8c8d; font-size: 12px; text-align: center;">
            ProConnect - Votre partenaire immobilier de confiance
          </p>
        </div>
      </body>
      </html>
    `,
    textContent: `
      Annulation de réservation
      
      Bonjour {{userName}},
      
      Votre réservation pour {{propertyName}} a été annulée.
      
      Détails de l'annulation :
      - Raison : {{cancellationReason}}
      - Référence : {{bookingId}}
      - Date d'annulation : {{cancellationDate}}
      
      Si vous souhaitez reprogrammer une visite, n'hésitez pas à nous contacter ou à consulter nos autres propriétés disponibles.
      
      Voir nos propriétés : {{propertiesUrl}}
      
      Merci de votre compréhension.
      
      ---
      ProConnect - Votre partenaire immobilier de confiance
    `,
    variables: ['userName', 'propertyName', 'cancellationReason', 'bookingId', 'cancellationDate', 'propertiesUrl'],
    categories: ['booking', 'cancellation'],
    language: 'fr',
    isDefault: true,
    status: TemplateStatus.ACTIVE
  },

  // ===== EMAILS DE PROPRIÉTÉ =====
  
  {
    name: 'new-property-alert-fr',
    subject: 'Nouvelle propriété disponible : {{propertyName}}',
    title: 'Alerte nouvelle propriété',
    description: 'Email d\'alerte pour une nouvelle propriété',
    type: TemplateType.NEW_PROPERTY_ALERT,
    htmlContent: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Nouvelle propriété disponible</title>
      </head>
      <body style="font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2c3e50; margin: 0;">🏠 Nouvelle propriété disponible !</h1>
          </div>
          
          <h2 style="color: #2c3e50;">Bonjour {{userName}},</h2>
          
          <p>Une nouvelle propriété correspondant à vos critères est disponible :</p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 30px 0;">
            <h3 style="color: #2c3e50; margin-top: 0;">{{propertyName}}</h3>
            <p><strong>Prix :</strong> {{propertyPrice}} €</p>
            <p><strong>Localisation :</strong> {{propertyLocation}}</p>
            <p><strong>Type :</strong> {{propertyType}}</p>
            <p><strong>Surface :</strong> {{propertySurface}} m²</p>
            <p><strong>Chambres :</strong> {{propertyBedrooms}}</p>
          </div>
          
          <p>{{propertyDescription}}</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="{{propertyUrl}}" style="background-color: #27ae60; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">Voir la propriété</a>
          </div>
          
          <p>Cette propriété pourrait vous intéresser ! N'hésitez pas à prendre rendez-vous pour une visite.</p>
          
          <hr style="border: none; border-top: 1px solid #ecf0f1; margin: 30px 0;">
          
          <p style="color: #7f8c8d; font-size: 12px; text-align: center;">
            ProConnect - Votre partenaire immobilier de confiance
          </p>
        </div>
      </body>
      </html>
    `,
    textContent: `
      Nouvelle propriété disponible !
      
      Bonjour {{userName}},
      
      Une nouvelle propriété correspondant à vos critères est disponible :
      
      {{propertyName}}
      - Prix : {{propertyPrice}} €
      - Localisation : {{propertyLocation}}
      - Type : {{propertyType}}
      - Surface : {{propertySurface}} m²
      - Chambres : {{propertyBedrooms}}
      
      {{propertyDescription}}
      
      Voir la propriété : {{propertyUrl}}
      
      Cette propriété pourrait vous intéresser ! N'hésitez pas à prendre rendez-vous pour une visite.
      
      ---
      ProConnect - Votre partenaire immobilier de confiance
    `,
    variables: ['userName', 'propertyName', 'propertyPrice', 'propertyLocation', 'propertyType', 'propertySurface', 'propertyBedrooms', 'propertyDescription', 'propertyUrl'],
    categories: ['property', 'alert', 'new'],
    language: 'fr',
    isDefault: true,
    status: TemplateStatus.ACTIVE
  },

  // ===== SMS =====
  
  {
    name: 'sms-reminder-fr',
    subject: 'Rappel de visite',
    title: 'Rappel SMS - Visite',
    description: 'SMS de rappel de visite',
    type: TemplateType.SMS_REMINDER,
    textContent: 'Bonjour {{userName}}, rappel : votre visite pour {{propertyName}} est prévue aujourd\'hui à {{visitTime}}. Référence : {{bookingId}}. ProConnect',
    variables: ['userName', 'propertyName', 'visitTime', 'bookingId'],
    categories: ['sms', 'reminder', 'visit'],
    language: 'fr',
    isDefault: true,
    status: TemplateStatus.ACTIVE
  },

  {
    name: 'sms-confirmation-fr',
    subject: 'Confirmation SMS',
    title: 'Confirmation SMS - Réservation',
    description: 'SMS de confirmation de réservation',
    type: TemplateType.SMS_CONFIRMATION,
    textContent: 'Bonjour {{userName}}, votre réservation pour {{propertyName}} le {{bookingDate}} à {{bookingTime}} a été confirmée. Référence : {{bookingId}}. ProConnect',
    variables: ['userName', 'propertyName', 'bookingDate', 'bookingTime', 'bookingId'],
    categories: ['sms', 'confirmation', 'booking'],
    language: 'fr',
    isDefault: true,
    status: TemplateStatus.ACTIVE
  }
];

// Fonction pour créer tous les templates par défaut
export async function createDefaultTemplates(templateService: any, userId: string) {
  const createdTemplates = [];
  
  for (const templateData of DEFAULT_TEMPLATES) {
    try {
      const template = await templateService.create(templateData, userId);
      createdTemplates.push(template);
      console.log(`Template créé : ${template.name}`);
    } catch (error) {
      console.error(`Erreur lors de la création du template ${templateData.name}:`, error.message);
    }
  }
  
  return createdTemplates;
}

// Fonction pour obtenir un template par type et langue
export async function getTemplateByType(templateService: any, type: TemplateType, language: string = 'fr') {
  try {
    return await templateService.findDefaultByType(type, language);
  } catch (error) {
    console.error(`Template non trouvé pour le type ${type} et la langue ${language}`);
    return null;
  }
}
