# Module Template

Ce module permet de gérer les templates HTML utilisés pour l'envoi d'emails dans l'application. Il offre une solution complète pour créer, modifier, publier et rendre des templates avec des variables dynamiques.

## Fonctionnalités

### 🎯 Gestion des Templates
- **Création** : Créer de nouveaux templates avec validation HTML
- **Modification** : Mettre à jour les templates existants
- **Suppression** : Supprimer des templates
- **Duplication** : Dupliquer un template existant
- **Publication** : Publier/archiver des templates

### 📧 Types de Templates
- **EMAIL** : Templates pour les emails
- **SMS** : Templates pour les SMS
- **NOTIFICATION** : Templates pour les notifications

### 🌍 Support Multilingue
- Gestion des langues par template
- Rendu conditionnel selon la langue
- Support des variables localisées

### 🔧 Rendu Dynamique
- Remplacement automatique des variables `{{variableName}}`
- Validation de sécurité du contenu HTML
- Rendu HTML et texte

### 📊 Statistiques et Organisation
- Statistiques d'utilisation
- Catégorisation des templates
- Templates par défaut par type
- Filtrage et recherche avancée

## Architecture

### Modèles de Données

#### TemplateEntity
```typescript
{
  name: string;              // Nom unique du template
  subject: string;           // Sujet pour les emails
  title: string;             // Titre du template
  description?: string;      // Description optionnelle
  type: TemplateType;        // Type (EMAIL, SMS, NOTIFICATION)
  status: TemplateStatus;    // Statut (ACTIVE, INACTIVE, DRAFT)
  htmlContent: string;       // Contenu HTML
  textContent?: string;      // Version texte optionnelle
  variables: string[];       // Variables disponibles
  categories: string[];      // Catégories
  language?: string;         // Langue du template
  version?: string;          // Version
  isDefault: boolean;        // Template par défaut
  createdBy: string;         // Créateur
  updatedBy: string;         // Dernier modificateur
  publishedAt?: Date;        // Date de publication
  archivedAt?: Date;         // Date d'archivage
}
```

### Services

#### TemplateService
Service principal avec les méthodes :
- `create()` : Créer un template
- `update()` : Mettre à jour un template
- `delete()` : Supprimer un template
- `publish()` : Publier un template
- `archive()` : Archiver un template
- `duplicate()` : Dupliquer un template
- `renderTemplate()` : Rendre un template avec variables
- `findByType()` : Trouver par type
- `findDefaultByType()` : Trouver le template par défaut
- `getStats()` : Obtenir les statistiques

#### TemplateRepository
Couche d'accès aux données avec :
- Opérations CRUD complètes
- Filtrage avancé
- Recherche par nom/type/statut
- Gestion des templates par défaut
- Statistiques et métadonnées

## API Endpoints

### Templates
- `POST /templates` - Créer un template
- `GET /templates` - Lister tous les templates
- `GET /templates/filter` - Filtrer les templates
- `GET /templates/:id` - Récupérer par ID
- `GET /templates/name/:name` - Récupérer par nom
- `PUT /templates/:id` - Mettre à jour
- `DELETE /templates/:id` - Supprimer

### Gestion des Statuts
- `PUT /templates/:id/publish` - Publier
- `PUT /templates/:id/archive` - Archiver
- `POST /templates/:id/duplicate` - Dupliquer

### Recherche par Type
- `GET /templates/type/:type` - Par type
- `GET /templates/type/:type/default` - Template par défaut
- `GET /templates/type/:type/active` - Templates actifs

### Rendu
- `POST /templates/render` - Rendre avec variables
- `POST /templates/render/:name` - Rendre par nom

### Métadonnées
- `GET /templates/stats/overview` - Statistiques
- `GET /templates/categories` - Catégories
- `GET /templates/languages` - Langues

## Utilisation

### Créer un Template
```typescript
const template = await templateService.create({
  name: 'welcome-email',
  subject: 'Bienvenue {{userName}} !',
  title: 'Email de bienvenue',
  type: TemplateType.EMAIL,
  htmlContent: '<h1>Bonjour {{userName}}</h1><p>Bienvenue sur notre plateforme !</p>',
  variables: ['userName'],
  categories: ['welcome', 'user'],
  language: 'fr'
}, userId);
```

### Rendre un Template
```typescript
const rendered = await templateService.renderTemplate({
  templateName: 'welcome-email',
  variables: {
    userName: 'John Doe'
  },
  language: 'fr'
});

console.log(rendered.htmlContent);
// Output: <h1>Bonjour John Doe</h1><p>Bienvenue sur notre plateforme !</p>
```

### Trouver le Template par Défaut
```typescript
const defaultTemplate = await templateService.findDefaultByType(
  TemplateType.EMAIL,
  'fr'
);
```

## Variables de Template

### Syntaxe
Les variables utilisent la syntaxe `{{variableName}}` :
```html
<h1>Bonjour {{userName}}</h1>
<p>Votre réservation pour {{propertyName}} le {{bookingDate}} a été confirmée.</p>
```

### Variables Communes
- `{{userName}}` - Nom de l'utilisateur
- `{{userEmail}}` - Email de l'utilisateur
- `{{propertyName}}` - Nom de la propriété
- `{{bookingDate}}` - Date de réservation
- `{{bookingId}}` - ID de la réservation
- `{{agentName}}` - Nom de l'agent
- `{{agencyName}}` - Nom de l'agence

## Sécurité

### Validation HTML
Le service valide automatiquement le contenu HTML pour :
- Détecter les scripts dangereux
- Empêcher les injections JavaScript
- Vérifier la structure de base

### Contrôles d'Accès
- Authentification JWT requise
- Traçabilité des modifications
- Gestion des permissions par rôle

## Intégration

### Avec le Service d'Email
```typescript
// Dans un service d'email
const template = await templateService.renderTemplateByName(
  'booking-confirmation',
  {
    userName: booking.visitor.name,
    propertyName: booking.publication.title,
    bookingDate: booking.startDate
  }
);

await emailService.send({
  to: booking.visitor.email,
  subject: template.subject,
  html: template.htmlContent,
  text: template.textContent
});
```

### Avec d'Autres Modules
Le module peut être facilement intégré avec :
- **BookingModule** : Templates de confirmation de réservation
- **PublicationModule** : Templates de notification de nouvelle publication
- **UserModule** : Templates de bienvenue et de récupération de mot de passe

## Configuration

### Variables d'Environnement
```env
# Configuration MongoDB (héritée de l'app principale)
MONGODB_URI=mongodb://localhost:27017/pro-connect

# Configuration des templates par défaut
DEFAULT_TEMPLATE_LANGUAGE=fr
```

### Options Avancées
- **Validation HTML** : Personnalisable via le service
- **Variables globales** : Possibilité d'ajouter des variables système
- **Cache** : Mise en cache des templates fréquemment utilisés
- **Versioning** : Gestion des versions de templates

## Tests

### Tests Unitaires
```bash
npm run test src/api/template
```

### Tests d'Intégration
```bash
npm run test:e2e -- --testPathPattern=template
```

## Maintenance

### Nettoyage
- Suppression automatique des templates orphelins
- Archivage des anciennes versions
- Optimisation des index MongoDB

### Monitoring
- Logs détaillés des opérations
- Métriques d'utilisation
- Alertes en cas d'erreur

## Support

Pour toute question ou problème :
1. Consulter la documentation Swagger : `/api-docs`
2. Vérifier les logs de l'application
3. Contacter l'équipe de développement

---

**Module Template** - Gestion complète des templates HTML pour l'envoi d'emails 🚀
