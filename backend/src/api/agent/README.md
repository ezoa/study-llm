# Module Agent

Ce module gère les agents et agences de la plateforme Pro-Connect selon les spécifications définies dans `db.yaml`.

## Modèles de données

### Agent
- `nom` (string, requis) - Nom de famille de l'agent
- `prenom` (string, requis) - Prénom de l'agent
- `email` (string, requis, unique) - Adresse email de l'agent
- `phone` (string, requis) - Numéro de téléphone
- `password` (string, optionnel) - Mot de passe hashé
- `agency` (ObjectId, optionnel) - Référence vers l'agence
- `enable` (boolean, défaut: true) - Statut d'activation du compte
- `is_admin` (boolean, défaut: false) - Statut administrateur
- `createdAt` (Date) - Date de création
- `updatedAt` (Date) - Date de dernière modification

### Agency
- `nom` (string, requis) - Nom de l'agence
- `description` (string, requis) - Description de l'agence
- `date_creation` (Date, optionnel) - Date de création de l'agence
- `logo` (string, optionnel) - URL du logo (géré automatiquement via MinIO)
- `adresse` (string, optionnel) - Adresse physique
- `banniere` (string, optionnel) - URL de la bannière (géré automatiquement via MinIO)
- `email` (string, requis, unique) - Adresse email de l'agence
- `phone` (string, requis) - Numéro de téléphone
- `enable` (boolean, défaut: true) - Statut d'activation
- `createdAt` (Date) - Date de création
- `updatedAt` (Date) - Date de dernière modification

## API Endpoints

### Gestion des agents (`/api/agents`)
- `POST /` - Créer un nouveau agent
- `GET /` - Récupérer tous les agents avec pagination et recherche
- `GET /stats` - Statistiques des agents
- `GET /admins` - Récupérer tous les agents administrateurs (JWT requis)
- `GET /search` - Rechercher des agents
- `GET /agency/:agencyId` - Récupérer tous les agents d'une agence
- `GET /:id` - Récupérer un agent par ID
- `PATCH /:id` - Mettre à jour un agent (JWT requis)
- `DELETE /:id` - Désactiver un agent (soft delete, JWT requis)
- `DELETE /:id/permanent` - Supprimer définitivement un agent (JWT requis)

### Authentification des agents (`/api/agent/auth`)
- `POST /login` - Connexion d'un agent
- `POST /register` - Inscription d'un nouveau agent
- `GET /profile` - Récupérer le profil de l'agent connecté (JWT requis)
- `POST /refresh` - Rafraîchir le token d'accès (JWT requis)

### Gestion des agences (`/api/agencies`)
- `POST /` - Créer une nouvelle agence (JWT requis)
- `GET /` - Récupérer toutes les agences avec pagination et recherche
- `GET /stats` - Statistiques des agences
- `GET /enabled` - Récupérer toutes les agences actives
- `GET /search` - Rechercher des agences
- `GET /:id` - Récupérer une agence par ID
- `PATCH /:id` - Mettre à jour une agence (JWT requis)
- `DELETE /:id` - Désactiver une agence (soft delete, JWT requis)
- `DELETE /:id/permanent` - Supprimer définitivement une agence (JWT requis)

### Demandes d'adhésion (`/api/join-requests`)
- `POST /` - Demander à rejoindre une agence (JWT requis)
- `GET /my-requests` - Récupérer mes demandes d'adhésion (JWT requis)
- `GET /agency/:agencyId` - Récupérer les demandes pour une agence (admin agence requis)
- `GET /agency/:agencyId/pending` - Récupérer les demandes en attente pour une agence
- `GET /stats` - Statistiques des demandes d'adhésion
- `GET /:id` - Récupérer une demande par ID (JWT requis)
- `PATCH /:id/respond` - Répondre à une demande (admin agence requis)
- `DELETE /:id` - Annuler sa propre demande (JWT requis)

## Fonctionnalités

### Sécurité
- Hashage automatique des mots de passe
- Validation des emails avec regex
- Vérification de l'unicité des emails et téléphones
- Authentification JWT pour les opérations sensibles
- Gestion des rôles (agent standard vs administrateur)

### Recherche
- Recherche par nom, prénom, email ou téléphone (agents)
- Recherche par nom, description, email, téléphone ou adresse (agences)
- Pagination des résultats
- Filtrage par statut (activé/désactivé)

### Relations
- Association agent-agence avec populate automatique
- Recherche d'agents par agence
- Gestion des agences actives
- Système de demandes d'adhésion avec workflow complet

### Workflow des demandes d'adhésion
- **Demande** : Un agent peut demander à rejoindre une agence
- **Validation** : Vérifications automatiques (agent libre, agence existante, pas de doublons)
- **Traitement** : Les admins d'agence peuvent approuver/rejeter les demandes
- **Intégration** : En cas d'approbation, l'agent est automatiquement ajouté à l'agence
- **Suivi** : Historique complet des demandes avec statuts et messages

### Gestion des données
- Soft delete (désactivation) par défaut
- Hard delete disponible pour la suppression définitive
- Validation complète des données avec class-validator
- Transformation automatique des données avec class-transformer
- Support des images en base64 (logo et bannière d'agence)

## Utilisation

### Importer le module

```typescript
import { AgentModule } from './api/agent/agent.module';

@Module({
  imports: [AgentModule],
})
export class AppModule {}
```

### Utiliser les services

```typescript
import { AgentService, AgencyService } from './api/agent';

@Injectable()
export class MyService {
  constructor(
    private readonly agentService: AgentService,
    private readonly agencyService: AgencyService,
  ) {}

  async createAgent(data: CreateAgentDto) {
    return await this.agentService.create(data);
  }

  async getAgentsByAgency(agencyId: string) {
    return await this.agentService.findByAgency(agencyId);
  }
}
```

## Structure du module

```
agent/
├── controller/
│   ├── agent.controller.ts            # Contrôleur CRUD agents
│   ├── agent-auth.controller.ts       # Contrôleur authentification agents
│   └── agency.controller.ts           # Contrôleur CRUD agences
├── dto/
│   ├── request/
│   │   ├── create-agent.dto.ts        # DTO création agent
│   │   ├── update-agent.dto.ts        # DTO mise à jour agent
│   │   ├── create-agency.dto.ts       # DTO création agence
│   │   ├── update-agency.dto.ts       # DTO mise à jour agence
│   │   └── agent-login.dto.ts         # DTO connexion agent
│   └── response/
│       ├── agent.dto.ts               # DTOs réponse agent
│       └── agency.dto.ts              # DTOs réponse agence
├── mapper/
│   ├── agent.mapper.ts                # Transformations agent
│   └── agency.mapper.ts               # Transformations agence
├── model/
│   ├── agent.model.ts                 # Modèle MongoDB agent
│   └── agency.model.ts                # Modèle MongoDB agence
├── repository/
│   ├── agent.repository.ts            # Repository agent
│   └── agency.repository.ts           # Repository agence
├── service/
│   ├── agent.service.ts               # Service métier agent
│   ├── agent-auth.service.ts          # Service authentification agent
│   └── agency.service.ts              # Service métier agence
├── agent.module.ts                    # Module NestJS
├── index.ts                           # Exports publics
└── README.md                          # Documentation
```

## Dépendances

- `@nestjs/common` - Framework NestJS
- `@nestjs/mongoose` - Intégration MongoDB
- `@nestjs/jwt` - Authentification JWT
- `@nestjs/swagger` - Documentation API
- `class-validator` - Validation des données
- `class-transformer` - Transformation des données
- `mongoose` - ODM MongoDB

## Tests

### Créer un agent
```bash
curl -X POST http://localhost:3000/api/agents \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "Dupont",
    "prenom": "Jean",
    "email": "jean.dupont@example.com",
    "phone": "221771234567",
    "password": "motdepasse123",
    "is_admin": false
  }'
```

### Créer une agence
```bash
curl -X POST http://localhost:3000/api/agencies \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "nom": "Agence Immobilière Pro",
    "description": "Agence spécialisée dans l'immobilier de luxe",
    "email": "contact@agence-pro.com",
    "phone": "221771234567",
    "adresse": "123 Avenue de la République, Dakar",
    "logo_base64": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
    "banniere_base64": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ..."
  }'
```

**Note**: Les champs `logo_base64` et `banniere_base64` acceptent des images en base64. Le système les convertit automatiquement en URLs via MinIO et optimise les images (redimensionnement, compression JPEG).

### Se connecter en tant qu'agent
```bash
curl -X POST http://localhost:3000/api/agent/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jean.dupont@example.com",
    "password": "motdepasse123"
  }'
```

### Récupérer les agents d'une agence
```bash
curl -X GET http://localhost:3000/api/agents/agency/AGENCY_ID
```

### Demander à rejoindre une agence
```bash
curl -X POST http://localhost:3000/api/join-requests \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "agency": "507f1f77bcf86cd799439011",
    "message": "Je souhaite rejoindre votre agence pour développer mes compétences."
  }'
```

### Répondre à une demande d'adhésion (Admin d'agence)
```bash
curl -X PATCH http://localhost:3000/api/join-requests/REQUEST_ID/respond \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN" \
  -d '{
    "status": "approved",
    "response_message": "Bienvenue dans notre équipe !"
  }'
```

### Consulter mes demandes d'adhésion
```bash
curl -X GET http://localhost:3000/api/join-requests/my-requests \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Consulter les demandes pour son agence (Admin)
```bash
curl -X GET "http://localhost:3000/api/join-requests/agency/AGENCY_ID?status=pending" \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN"
```
