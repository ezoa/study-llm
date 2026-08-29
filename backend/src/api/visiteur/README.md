# Module Visiteur

Ce module gère les visiteurs de la plateforme Pro-Connect selon les spécifications définies dans `db.yaml`.

## Modèle de données

Le modèle `Visiteur` contient les champs suivants :
- `nom` (string, requis) - Nom de famille du visiteur
- `prenoms` (string, requis) - Prénom(s) du visiteur
- `email` (string, requis, unique) - Adresse email du visiteur
- `phone` (string, requis) - Numéro de téléphone
- `password` (string, optionnel) - Mot de passe hashé
- `enable` (boolean, défaut: true) - Statut d'activation du compte
- `createdAt` (Date) - Date de création
- `updatedAt` (Date) - Date de dernière modification

## API Endpoints

### Gestion des visiteurs (`/api/visiteurs`)

- `POST /` - Créer un nouveau visiteur
- `GET /` - Récupérer tous les visiteurs avec pagination et recherche
- `GET /stats` - Statistiques des visiteurs
- `GET /search` - Rechercher des visiteurs
- `GET /:id` - Récupérer un visiteur par ID
- `PATCH /:id` - Mettre à jour un visiteur (authentification requise)
- `DELETE /:id` - Désactiver un visiteur (soft delete, authentification requise)
- `DELETE /:id/permanent` - Supprimer définitivement un visiteur (authentification requise)

### Authentification (`/api/visiteur-auth`)

- `POST /login` - Connexion d'un visiteur
- `POST /register` - Inscription d'un nouveau visiteur

## Fonctionnalités

### Sécurité
- Hashage automatique des mots de passe
- Validation des emails avec regex
- Vérification de l'unicité des emails et téléphones
- Authentification JWT pour les opérations sensibles

### Recherche
- Recherche par nom, prénom, email ou téléphone
- Pagination des résultats
- Filtrage par statut (activé/désactivé)

### Gestion des données
- Soft delete (désactivation) par défaut
- Hard delete disponible pour la suppression définitive
- Validation complète des données avec class-validator
- Transformation automatique des données avec class-transformer

## Utilisation

### Importer le module

```typescript
import { VisiteurModule } from './api/visiteur/visiteur.module';

@Module({
  imports: [VisiteurModule],
})
export class AppModule {}
```

### Utiliser le service

```typescript
import { VisiteurService } from './api/visiteur';

@Injectable()
export class MyService {
  constructor(private readonly visiteurService: VisiteurService) {}

  async createVisiteur(data: CreateVisiteurDto) {
    return await this.visiteurService.create(data);
  }
}
```

## Structure du module

```
visiteur/
├── controller/
│   ├── visiteur.controller.ts          # Contrôleur principal CRUD
│   └── visiteur-auth.controller.ts     # Contrôleur d'authentification
├── dto/
│   ├── request/
│   │   ├── create-visiteur.dto.ts      # DTO de création
│   │   ├── update-visiteur.dto.ts      # DTO de mise à jour
│   │   └── visiteur-login.dto.ts       # DTO de connexion
│   └── response/
│       └── visiteur.dto.ts             # DTOs de réponse
├── mapper/
│   └── visiteur.mapper.ts              # Transformations DTO/Entity
├── model/
│   └── visiteur.model.ts               # Modèle MongoDB/Mongoose
├── repository/
│   └── visiteur.repository.ts          # Couche d'accès aux données
├── service/
│   └── visiteur.service.ts             # Logique métier
├── visiteur.module.ts                  # Module NestJS
├── index.ts                            # Exports publics
└── README.md                           # Documentation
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

Pour tester le module, utilisez les endpoints avec des outils comme Postman ou curl :

```bash
# Créer un visiteur
curl -X POST http://localhost:3000/api/visiteurs \
  -H "Content-Type: application/json" \
  -d '{
    "nom": "Doe",
    "prenoms": "John",
    "email": "john.doe@example.com",
    "phone": "221771234567",
    "password": "motdepasse123"
  }'

# Se connecter
curl -X POST http://localhost:3000/api/visiteur-auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "motdepasse123"
  }'
```
