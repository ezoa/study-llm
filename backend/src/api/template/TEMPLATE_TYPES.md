# Types de Templates ProConnect

Ce document détaille tous les types de templates disponibles dans l'application ProConnect, organisés par catégorie.

## 📧 Emails de Bienvenue et Onboarding

### `WELCOME_EMAIL`
- **Description** : Email de bienvenue envoyé aux nouveaux utilisateurs
- **Variables communes** : `{{userName}}`, `{{userEmail}}`, `{{registrationDate}}`
- **Exemple d'utilisation** : Nouvelle inscription d'utilisateur

### `ACCOUNT_VERIFICATION`
- **Description** : Email de vérification de compte
- **Variables communes** : `{{userName}}`, `{{verificationLink}}`, `{{expiryDate}}`
- **Exemple d'utilisation** : Vérification d'email après inscription

### `PASSWORD_RESET`
- **Description** : Email de réinitialisation de mot de passe
- **Variables communes** : `{{userName}}`, `{{resetLink}}`, `{{expiryDate}}`
- **Exemple d'utilisation** : Demande de réinitialisation de mot de passe

## 🏠 Emails de Réservation et Visite

### `RESERVATION_CONFIRMATION`
- **Description** : Confirmation de réservation de visite
- **Variables communes** : `{{userName}}`, `{{propertyName}}`, `{{bookingDate}}`, `{{bookingTime}}`, `{{agentName}}`, `{{bookingId}}`
- **Exemple d'utilisation** : Réservation confirmée par l'agent

### `RESERVATION_CANCELLATION`
- **Description** : Annulation de réservation
- **Variables communes** : `{{userName}}`, `{{propertyName}}`, `{{cancellationReason}}`, `{{bookingId}}`
- **Exemple d'utilisation** : Annulation de réservation par l'utilisateur ou l'agent

### `RESERVATION_REMINDER`
- **Description** : Rappel de réservation
- **Variables communes** : `{{userName}}`, `{{propertyName}}`, `{{bookingDate}}`, `{{bookingTime}}`, `{{bookingId}}`
- **Exemple d'utilisation** : Rappel 24h avant la visite

### `VISIT_CONFIRMATION`
- **Description** : Confirmation de visite
- **Variables communes** : `{{userName}}`, `{{propertyName}}`, `{{visitDate}}`, `{{visitTime}}`, `{{agentName}}`
- **Exemple d'utilisation** : Visite confirmée

### `VISIT_CANCELLATION`
- **Description** : Annulation de visite
- **Variables communes** : `{{userName}}`, `{{propertyName}}`, `{{cancellationReason}}`
- **Exemple d'utilisation** : Annulation de visite

### `VISIT_REMINDER`
- **Description** : Rappel de visite
- **Variables communes** : `{{userName}}`, `{{propertyName}}`, `{{visitDate}}`, `{{visitTime}}`
- **Exemple d'utilisation** : Rappel de visite

## 🏢 Emails de Publication

### `NEW_PROPERTY_ALERT`
- **Description** : Alerte nouvelle propriété
- **Variables communes** : `{{userName}}`, `{{propertyName}}`, `{{propertyPrice}}`, `{{propertyLocation}}`, `{{propertyUrl}}`
- **Exemple d'utilisation** : Nouvelle propriété correspondant aux critères

### `PROPERTY_UPDATE`
- **Description** : Mise à jour de propriété
- **Variables communes** : `{{userName}}`, `{{propertyName}}`, `{{updateType}}`, `{{newValue}}`, `{{propertyUrl}}`
- **Exemple d'utilisation** : Changement de prix, disponibilité, etc.

### `PROPERTY_SOLD`
- **Description** : Propriété vendue
- **Variables communes** : `{{userName}}`, `{{propertyName}}`, `{{saleDate}}`, `{{propertyUrl}}`
- **Exemple d'utilisation** : Propriété vendue

## 📞 Emails de Contact et Support

### `CONTACT_REQUEST`
- **Description** : Demande de contact
- **Variables communes** : `{{userName}}`, `{{userEmail}}`, `{{userPhone}}`, `{{message}}`, `{{propertyName}}`
- **Exemple d'utilisation** : Formulaire de contact rempli

### `CONTACT_CONFIRMATION`
- **Description** : Confirmation de contact
- **Variables communes** : `{{userName}}`, `{{contactDate}}`, `{{agentName}}`, `{{agentPhone}}`
- **Exemple d'utilisation** : Confirmation de réception de la demande

### `SUPPORT_REQUEST`
- **Description** : Demande de support
- **Variables communes** : `{{userName}}`, `{{userEmail}}`, `{{issueType}}`, `{{description}}`, `{{ticketId}}`
- **Exemple d'utilisation** : Ticket de support créé

## 🎯 Emails de Promotion et Marketing

### `PROMOTIONAL_OFFER`
- **Description** : Offre promotionnelle
- **Variables communes** : `{{userName}}`, `{{offerTitle}}`, `{{offerDescription}}`, `{{discountAmount}}`, `{{expiryDate}}`
- **Exemple d'utilisation** : Offres spéciales, réductions

### `NEWSLETTER`
- **Description** : Newsletter
- **Variables communes** : `{{userName}}`, `{{newsletterContent}}`, `{{unsubscribeLink}}`
- **Exemple d'utilisation** : Newsletter mensuelle

### `SPECIAL_OFFER`
- **Description** : Offre spéciale
- **Variables communes** : `{{userName}}`, `{{offerTitle}}`, `{{offerDescription}}`, `{{validUntil}}`
- **Exemple d'utilisation** : Offres limitées dans le temps

## ⚙️ Emails de Système

### `SYSTEM_NOTIFICATION`
- **Description** : Notification système
- **Variables communes** : `{{userName}}`, `{{notificationTitle}}`, `{{notificationMessage}}`
- **Exemple d'utilisation** : Notifications générales du système

### `MAINTENANCE_ALERT`
- **Description** : Alerte de maintenance
- **Variables communes** : `{{maintenanceDate}}`, `{{maintenanceDuration}}`, `{{affectedServices}}`
- **Exemple d'utilisation** : Maintenance planifiée

### `SECURITY_ALERT`
- **Description** : Alerte de sécurité
- **Variables communes** : `{{userName}}`, `{{alertType}}`, `{{actionRequired}}`, `{{timestamp}}`
- **Exemple d'utilisation** : Connexion suspecte, changement de mot de passe

## 📱 SMS

### `SMS_REMINDER`
- **Description** : Rappel SMS
- **Variables communes** : `{{userName}}`, `{{reminderType}}`, `{{date}}`, `{{time}}`
- **Exemple d'utilisation** : Rappel de visite par SMS

### `SMS_CONFIRMATION`
- **Description** : Confirmation SMS
- **Variables communes** : `{{userName}}`, `{{confirmationType}}`, `{{reference}}`
- **Exemple d'utilisation** : Confirmation de réservation par SMS

### `SMS_ALERT`
- **Description** : Alerte SMS
- **Variables communes** : `{{userName}}`, `{{alertMessage}}`, `{{urgency}}`
- **Exemple d'utilisation** : Alertes urgentes

## 🔔 Notifications Push

### `PUSH_NOTIFICATION`
- **Description** : Notification push
- **Variables communes** : `{{title}}`, `{{message}}`, `{{actionUrl}}`
- **Exemple d'utilisation** : Notifications push générales

### `PUSH_ALERT`
- **Description** : Alerte push
- **Variables communes** : `{{alertTitle}}`, `{{alertMessage}}`, `{{priority}}`
- **Exemple d'utilisation** : Alertes push importantes

## Utilisation dans le Code

### Créer un Template de Type Spécifique
```typescript
const welcomeTemplate = await templateService.create({
  name: 'welcome-email-fr',
  subject: 'Bienvenue {{userName}} sur ProConnect !',
  title: 'Email de bienvenue',
  type: TemplateType.WELCOME_EMAIL,
  htmlContent: '<h1>Bonjour {{userName}} !</h1>',
  variables: ['userName', 'userEmail'],
  categories: ['welcome', 'onboarding'],
  language: 'fr'
}, userId);
```

### Trouver les Templates par Type
```typescript
// Trouver tous les templates de confirmation de réservation
const reservationTemplates = await templateService.findByType(
  TemplateType.RESERVATION_CONFIRMATION
);

// Trouver le template par défaut pour les emails de bienvenue
const defaultWelcomeTemplate = await templateService.findDefaultByType(
  TemplateType.WELCOME_EMAIL,
  'fr'
);
```

### Rendre un Template Spécifique
```typescript
const rendered = await templateService.renderTemplateByName(
  'reservation-confirmation-fr',
  {
    userName: 'John Doe',
    propertyName: 'Appartement T3',
    bookingDate: '2024-01-15',
    bookingTime: '14:00',
    agentName: 'Marie Martin',
    bookingId: 'BK123456'
  }
);
```

## Bonnes Pratiques

### Nommage des Templates
- Utilisez des noms descriptifs : `welcome-email-fr`, `reservation-confirmation-en`
- Incluez la langue dans le nom pour les templates multilingues
- Utilisez des tirets pour séparer les mots

### Variables
- Documentez toutes les variables disponibles dans le template
- Utilisez des noms de variables explicites
- Fournissez des valeurs par défaut quand possible

### Catégories
- Utilisez des catégories pour organiser les templates
- Exemples : `['welcome', 'onboarding']`, `['booking', 'confirmation']`

### Langues
- Créez des versions pour chaque langue supportée
- Utilisez les codes de langue ISO : `fr`, `en`, `es`, etc.

## Migration des Anciens Templates

Si vous avez des templates existants avec les anciens types génériques (`EMAIL`, `SMS`, `NOTIFICATION`), vous pouvez les migrer vers les nouveaux types spécifiques :

```typescript
// Ancien template
{
  name: 'welcome-email',
  type: TemplateType.EMAIL, // Ancien type générique
  // ...
}

// Nouveau template
{
  name: 'welcome-email-fr',
  type: TemplateType.WELCOME_EMAIL, // Nouveau type spécifique
  // ...
}
```

Cette organisation permet une meilleure gestion et une utilisation plus précise des templates dans l'application ProConnect.
