# Exemples d'Utilisation du Module Template

## 1. Création de Templates de Base

### Template d'Email de Bienvenue
```typescript
const welcomeTemplate = await templateService.create({
  name: 'welcome-email',
  subject: 'Bienvenue {{userName}} sur ProConnect !',
  title: 'Email de bienvenue',
  description: 'Email envoyé aux nouveaux utilisateurs',
  type: TemplateType.WELCOME_EMAIL,
  htmlContent: `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Bienvenue</title>
    </head>
    <body>
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #2c3e50;">Bonjour {{userName}} !</h1>
        <p>Bienvenue sur ProConnect, votre plateforme de confiance pour trouver votre logement idéal.</p>
        <p>Votre compte a été créé avec succès avec l'email : <strong>{{userEmail}}</strong></p>
        <div style="background-color: #ecf0f1; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h3>Prochaines étapes :</h3>
          <ul>
            <li>Complétez votre profil</li>
            <li>Explorez nos propriétés</li>
            <li>Prenez rendez-vous pour des visites</li>
          </ul>
        </div>
        <p>À bientôt sur ProConnect !</p>
        <p style="color: #7f8c8d; font-size: 12px;">
          Cet email a été envoyé automatiquement, merci de ne pas y répondre.
        </p>
      </div>
    </body>
    </html>
  `,
  textContent: `
    Bonjour {{userName}} !
    
    Bienvenue sur ProConnect, votre plateforme de confiance pour trouver votre logement idéal.
    
    Votre compte a été créé avec succès avec l'email : {{userEmail}}
    
    Prochaines étapes :
    - Complétez votre profil
    - Explorez nos propriétés
    - Prenez rendez-vous pour des visites
    
    À bientôt sur ProConnect !
  `,
  variables: ['userName', 'userEmail'],
  categories: ['welcome', 'user', 'onboarding'],
  language: 'fr',
  isDefault: true
}, userId);
```

### Template de Confirmation de Réservation
```typescript
const bookingTemplate = await templateService.create({
  name: 'booking-confirmation',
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
    <body>
      <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #27ae60;">Réservation confirmée !</h1>
        <p>Bonjour {{userName}},</p>
        <p>Votre demande de visite pour <strong>{{propertyName}}</strong> a été confirmée.</p>
        
        <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h3>Détails de votre visite :</h3>
          <p><strong>Date :</strong> {{bookingDate}}</p>
          <p><strong>Heure :</strong> {{bookingTime}}</p>
          <p><strong>Adresse :</strong> {{propertyAddress}}</p>
          <p><strong>Agent :</strong> {{agentName}}</p>
          <p><strong>Référence :</strong> {{bookingId}}</p>
        </div>
        
        <p>Votre agent vous contactera pour confirmer les derniers détails.</p>
        <p>À bientôt !</p>
      </div>
    </body>
    </html>
  `,
  variables: ['userName', 'propertyName', 'bookingDate', 'bookingTime', 'propertyAddress', 'agentName', 'bookingId'],
  categories: ['booking', 'confirmation', 'visit'],
  language: 'fr'
}, userId);
```

## 2. Utilisation dans les Services

### Service d'Email avec Templates
```typescript
@Injectable()
export class EmailService {
  constructor(
    private readonly templateService: TemplateService,
    private readonly mailerService: MailerService
  ) {}

  async sendWelcomeEmail(user: User): Promise<void> {
    const template = await this.templateService.renderTemplateByName(
      'welcome-email',
      {
        userName: user.firstName + ' ' + user.lastName,
        userEmail: user.email
      },
      'fr'
    );

    await this.mailerService.sendMail({
      to: user.email,
      subject: template.subject,
      html: template.htmlContent,
      text: template.textContent
    });
  }

  async sendBookingConfirmation(booking: Booking): Promise<void> {
    const template = await this.templateService.renderTemplateByName(
      'booking-confirmation',
      {
        userName: booking.visitor.name,
        propertyName: booking.publication.title,
        bookingDate: new Date(booking.startDate).toLocaleDateString('fr-FR'),
        bookingTime: new Date(booking.startDate).toLocaleTimeString('fr-FR', { 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        propertyAddress: booking.publication.address,
        agentName: booking.publication.agent.name,
        bookingId: booking.id
      },
      'fr'
    );

    await this.mailerService.sendMail({
      to: booking.visitor.email,
      subject: template.subject,
      html: template.htmlContent,
      text: template.textContent
    });
  }
}
```

### Service de Notification
```typescript
@Injectable()
export class NotificationService {
  constructor(
    private readonly templateService: TemplateService,
    private readonly smsService: SmsService
  ) {}

  async sendSmsNotification(user: User, message: string): Promise<void> {
    const template = await this.templateService.renderTemplateByName(
      'notification-sms',
      {
        userName: user.firstName,
        message: message,
        timestamp: new Date().toLocaleString('fr-FR')
      },
      'fr'
    );

    await this.smsService.send({
      to: user.phone,
      message: template.textContent
    });
  }
}
```

## 3. Templates Multilingues

### Template en Français
```typescript
const frenchTemplate = await templateService.create({
  name: 'property-alert-fr',
  subject: 'Nouvelle propriété disponible : {{propertyName}}',
  title: 'Alerte propriété - Français',
  type: TemplateType.EMAIL,
  htmlContent: `
    <h1>Nouvelle propriété disponible !</h1>
    <p>Bonjour {{userName}},</p>
    <p>Une nouvelle propriété correspondant à vos critères est disponible :</p>
    <h2>{{propertyName}}</h2>
    <p>Prix : {{propertyPrice}} €</p>
    <p>Localisation : {{propertyLocation}}</p>
    <a href="{{propertyUrl}}">Voir la propriété</a>
  `,
  variables: ['userName', 'propertyName', 'propertyPrice', 'propertyLocation', 'propertyUrl'],
  language: 'fr'
}, userId);
```

### Template en Anglais
```typescript
const englishTemplate = await templateService.create({
  name: 'property-alert-en',
  subject: 'New property available: {{propertyName}}',
  title: 'Property Alert - English',
  type: TemplateType.EMAIL,
  htmlContent: `
    <h1>New property available!</h1>
    <p>Hello {{userName}},</p>
    <p>A new property matching your criteria is available:</p>
    <h2>{{propertyName}}</h2>
    <p>Price: {{propertyPrice}} €</p>
    <p>Location: {{propertyLocation}}</p>
    <a href="{{propertyUrl}}">View property</a>
  `,
  variables: ['userName', 'propertyName', 'propertyPrice', 'propertyLocation', 'propertyUrl'],
  language: 'en'
}, userId);
```

## 4. Gestion des Templates par Défaut

### Définir un Template par Défaut
```typescript
// Créer un template par défaut pour les emails de bienvenue
const defaultWelcomeTemplate = await templateService.create({
  name: 'default-welcome-email',
  subject: 'Bienvenue sur ProConnect',
  title: 'Template par défaut - Bienvenue',
  type: TemplateType.EMAIL,
  htmlContent: '<h1>Bienvenue {{userName}} !</h1>',
  variables: ['userName'],
  isDefault: true,
  language: 'fr'
}, userId);
```

### Utiliser le Template par Défaut
```typescript
// Récupérer automatiquement le template par défaut
const defaultTemplate = await templateService.findDefaultByType(
  TemplateType.EMAIL,
  'fr'
);

// Ou utiliser directement dans le service
async sendDefaultWelcomeEmail(user: User): Promise<void> {
  const template = await this.templateService.findDefaultByType(
    TemplateType.EMAIL,
    user.language || 'fr'
  );
  
  const rendered = await this.templateService.renderTemplateByName(
    template.name,
    { userName: user.firstName }
  );
  
  // Envoyer l'email...
}
```

## 5. Templates avec Conditions

### Template Conditionnel
```typescript
const conditionalTemplate = await templateService.create({
  name: 'booking-status-update',
  subject: 'Mise à jour de votre réservation - {{propertyName}}',
  title: 'Mise à jour de réservation',
  type: TemplateType.EMAIL,
  htmlContent: `
    <h1>Mise à jour de votre réservation</h1>
    <p>Bonjour {{userName}},</p>
    
    {{#if isConfirmed}}
      <div style="background-color: #d4edda; padding: 15px; border-radius: 5px;">
        <h2 style="color: #155724;">✅ Réservation confirmée</h2>
        <p>Votre visite pour <strong>{{propertyName}}</strong> a été confirmée.</p>
        <p>Date : {{bookingDate}}</p>
        <p>Heure : {{bookingTime}}</p>
      </div>
    {{else}}
      <div style="background-color: #f8d7da; padding: 15px; border-radius: 5px;">
        <h2 style="color: #721c24;">❌ Réservation annulée</h2>
        <p>Votre visite pour <strong>{{propertyName}}</strong> a été annulée.</p>
        <p>Raison : {{cancellationReason}}</p>
      </div>
    {{/if}}
    
    <p>Pour toute question, contactez-nous.</p>
  `,
  variables: ['userName', 'propertyName', 'isConfirmed', 'bookingDate', 'bookingTime', 'cancellationReason'],
  categories: ['booking', 'status', 'update']
}, userId);
```

## 6. Templates pour SMS

### Template SMS Simple
```typescript
const smsTemplate = await templateService.create({
  name: 'booking-reminder-sms',
  subject: 'Rappel de visite',
  title: 'Rappel SMS - Visite',
  type: TemplateType.SMS,
  textContent: 'Bonjour {{userName}}, rappel : votre visite pour {{propertyName}} est prévue aujourd\'hui à {{bookingTime}}. Référence : {{bookingId}}',
  variables: ['userName', 'propertyName', 'bookingTime', 'bookingId'],
  categories: ['sms', 'reminder', 'booking'],
  language: 'fr'
}, userId);
```

## 7. Gestion des Erreurs

### Gestion des Templates Manquants
```typescript
async sendEmailWithFallback(templateName: string, variables: any, user: User): Promise<void> {
  try {
    const template = await this.templateService.renderTemplateByName(
      templateName,
      variables,
      user.language
    );
    
    await this.mailerService.sendMail({
      to: user.email,
      subject: template.subject,
      html: template.htmlContent
    });
  } catch (error) {
    if (error instanceof NotFoundException) {
      // Utiliser le template par défaut
      const defaultTemplate = await this.templateService.findDefaultByType(
        TemplateType.EMAIL,
        user.language || 'fr'
      );
      
      const rendered = await this.templateService.renderTemplateByName(
        defaultTemplate.name,
        variables
      );
      
      await this.mailerService.sendMail({
        to: user.email,
        subject: rendered.subject,
        html: rendered.htmlContent
      });
    } else {
      throw error;
    }
  }
}
```

## 8. Tests des Templates

### Test de Rendu
```typescript
describe('TemplateService', () => {
  it('should render template with variables', async () => {
    const template = await templateService.renderTemplateByName(
      'welcome-email',
      {
        userName: 'John Doe',
        userEmail: 'john@example.com'
      }
    );

    expect(template.htmlContent).toContain('John Doe');
    expect(template.htmlContent).toContain('john@example.com');
    expect(template.htmlContent).not.toContain('{{userName}}');
  });

  it('should handle missing variables', async () => {
    const template = await templateService.renderTemplateByName(
      'welcome-email',
      { userName: 'John Doe' } // userEmail manquant
    );

    expect(template.htmlContent).toContain('John Doe');
    expect(template.htmlContent).not.toContain('{{userEmail}}');
  });
});
```

Ces exemples montrent comment utiliser efficacement le module Template dans différents contextes de l'application ProConnect.
