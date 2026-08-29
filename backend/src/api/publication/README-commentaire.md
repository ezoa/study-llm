# Module Comment

## 📝 Description

Le module Comment permet aux visiteurs de laisser des commentaires et des notes sur les publications immobilières. Il inclut un système de modération pour approuver ou rejeter les commentaires avant qu'ils soient visibles publiquement.

## 🚀 Fonctionnalités

### Pour les Visiteurs
- ✅ Créer un commentaire avec note (1-5 étoiles)
- ✅ Voir ses propres commentaires
- ✅ Voir les commentaires approuvés d'une publication
- ✅ Vérifier s'il a déjà commenté une publication
- ✅ Système anti-doublon (un seul commentaire par publication)

### Pour les Agents/Administrateurs
- ✅ Modérer les commentaires (approuver/rejeter)
- ✅ Ajouter des notes de modération
- ✅ Voir les commentaires en attente
- ✅ Statistiques détaillées
- ✅ Distribution des notes

### Fonctionnalités Avancées
- ✅ Système de notation (1-5 étoiles)
- ✅ Calcul automatique de la note moyenne
- ✅ Distribution des notes par publication
- ✅ Pagination et filtrage
- ✅ Statistiques globales

## 🏗️ Architecture

```
src/api/comment/
├── model/
│   └── comment.model.ts          # Schéma Mongoose
├── dto/
│   ├── request/
│   │   ├── create-comment.dto.ts
│   │   ├── update-comment.dto.ts
│   │   └── comment-filters.dto.ts
│   └── response/
│       ├── comment.dto.ts
│       └── comment-with-publication.dto.ts
├── repository/
│   └── comment.repository.ts     # Couche d'accès aux données
├── service/
│   └── comment.service.ts        # Logique métier
├── controller/
│   └── comment.controller.ts     # Endpoints REST
├── mapper/
│   └── comment.mapper.ts         # Transformation des données
├── comment.module.ts             # Module NestJS
└── index.ts                      # Exports
```

## 📊 Modèle de Données

### CommentEntity
```typescript
{
  text: string;                    // Texte du commentaire (max 1000 caractères)
  rating: number;                  // Note de 1 à 5
  status: CommentStatus;           // PENDING, APPROVED, REJECTED
  visitor: ObjectId;               // Référence vers le visiteur
  publication: ObjectId;           // Référence vers la publication
  visitorName: string;             // Snapshot du nom du visiteur
  visitorEmail: string;            // Snapshot de l'email du visiteur
  agentNotes: string;              // Notes de l'agent pour modération
  approvedAt: Date;                // Date d'approbation
  rejectedAt: Date;                // Date de rejet
  rejectionReason: string;         // Raison du rejet
  createdAt: Date;                 // Date de création
  updatedAt: Date;                 // Date de mise à jour
}
```

### Statuts des Commentaires
- **PENDING** : En attente de modération
- **APPROVED** : Approuvé et visible publiquement
- **REJECTED** : Rejeté et non visible

## 🔌 Endpoints API

### 🔐 Authentification
Tous les endpoints nécessitent une authentification JWT.

### 📝 Création et Gestion

#### `POST /comments`
Créer un nouveau commentaire
```json
{
  "publication": "507f1f77bcf86cd799439011",
  "text": "Très belle propriété, je recommande !",
  "rating": 5
}
```

#### `GET /comments`
Récupérer les commentaires avec filtres
```
GET /comments?status=approved&publication=507f1f77bcf86cd799439011&minRating=4&page=1&limit=10
```

#### `GET /comments/my-comments`
Récupérer les commentaires de l'utilisateur connecté

#### `GET /comments/publication/:publicationId`
Récupérer les commentaires d'une publication (approuvés uniquement)

#### `GET /comments/publication/:publicationId/stats`
Récupérer les statistiques d'une publication
```json
{
  "totalComments": 15,
  "averageRating": 4.2,
  "ratingDistribution": {
    "1": 0,
    "2": 1,
    "3": 2,
    "4": 8,
    "5": 4
  }
}
```

#### `GET /comments/publication/:publicationId/check`
Vérifier si l'utilisateur a déjà commenté
```json
{
  "hasCommented": true
}
```

### 🔍 Consultation

#### `GET /comments/:id`
Récupérer un commentaire par ID

#### `GET /comments/count/my-comments`
Nombre de commentaires de l'utilisateur connecté

#### `GET /comments/count/publication/:publicationId`
Nombre de commentaires d'une publication

#### `GET /comments/rating/publication/:publicationId`
Note moyenne d'une publication
```json
{
  "averageRating": 4.2
}
```

#### `GET /comments/rating/distribution/:publicationId`
Distribution des notes d'une publication

### ⚙️ Modération (Agents/Admin)

#### `PUT /comments/:id/approve`
Approuver un commentaire
```json
{
  "agentNotes": "Commentaire approuvé après vérification"
}
```

#### `PUT /comments/:id/reject`
Rejeter un commentaire
```json
{
  "rejectionReason": "Commentaire inapproprié",
  "agentNotes": "Contenu non conforme aux règles"
}
```

#### `GET /comments/pending`
Récupérer les commentaires en attente de modération

#### `GET /comments/stats/overview`
Statistiques globales
```json
{
  "totalComments": 150,
  "pendingComments": 12,
  "approvedComments": 125,
  "rejectedComments": 13,
  "averageRating": 4.1
}
```

### 🔧 Gestion

#### `PUT /comments/:id`
Mettre à jour un commentaire

#### `DELETE /comments/:id`
Supprimer un commentaire

## 🛡️ Sécurité

### Validation des Données
- **Texte** : Maximum 1000 caractères
- **Note** : Entre 1 et 5 étoiles
- **Publication** : ID MongoDB valide
- **Anti-doublon** : Un seul commentaire par visiteur par publication

### Authentification
- Tous les endpoints protégés par JWT
- Récupération automatique des informations du visiteur depuis le token

### Modération
- Système d'approbation/rejet par les agents
- Notes de modération pour traçabilité
- Raisons de rejet pour transparence

## 📈 Statistiques et Métriques

### Par Publication
- Nombre total de commentaires
- Note moyenne
- Distribution des notes (1-5 étoiles)
- Pourcentage d'approbation

### Globales
- Total des commentaires
- Commentaires en attente
- Commentaires approuvés/rejetés
- Note moyenne globale

## 🔗 Intégrations

### Module Publication
- Ajout de méthodes pour récupérer les statistiques de commentaires
- Intégration dans les détails de publication

### Module Visitor
- Utilisation des informations du visiteur connecté
- Snapshot des données pour traçabilité

## 🚀 Utilisation

### Installation
Le module est automatiquement intégré dans l'application principale.

### Configuration
Aucune configuration supplémentaire requise.

### Exemples d'Utilisation

#### Créer un commentaire
```bash
curl -X POST http://localhost:3000/comments \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "publication": "507f1f77bcf86cd799439011",
    "text": "Excellente propriété, très bien située !",
    "rating": 5
  }'
```

#### Récupérer les commentaires d'une publication
```bash
curl -X GET "http://localhost:3000/comments/publication/507f1f77bcf86cd799439011?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### Approuver un commentaire
```bash
curl -X PUT http://localhost:3000/comments/507f1f77bcf86cd799439012/approve \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "agentNotes": "Commentaire approuvé"
  }'
```

## 🐛 Gestion des Erreurs

### Codes d'Erreur
- **400 Bad Request** : Données invalides
- **401 Unauthorized** : Token invalide
- **404 Not Found** : Commentaire non trouvé
- **409 Conflict** : Commentaire déjà existant pour cette publication

### Messages d'Erreur
- Messages d'erreur en français
- Validation détaillée des champs
- Raisons spécifiques pour les rejets

## 📝 Notes de Développement

### Bonnes Pratiques
- Utilisation de `forwardRef` pour éviter les dépendances circulaires
- Validation stricte des données d'entrée
- Logging des actions importantes
- Gestion des erreurs appropriée

### Performance
- Index sur les champs fréquemment utilisés
- Pagination pour les listes
- Agrégations optimisées pour les statistiques

### Évolutivité
- Architecture modulaire
- Séparation claire des responsabilités
- API extensible pour de futures fonctionnalités

