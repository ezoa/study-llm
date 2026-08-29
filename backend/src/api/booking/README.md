# Module Booking

Ce module gère les réservations et visites des visiteurs pour les publications immobilières.

## Fonctionnalités

### Réservations
- Créer une réservation pour une période donnée
- Vérifier la disponibilité des dates
- Gérer les statuts (en attente, confirmée, annulée, terminée, rejetée)
- Notes du visiteur et de l'agent

### Visites
- Planifier une visite à une date spécifique
- Vérifier la disponibilité de la date
- Gérer les statuts (en attente, confirmée, annulée, terminée, rejetée)
- Notes du visiteur et de l'agent

### Gestion générale
- Recherche et filtrage avancés
- Statistiques et compteurs
- Gestion des conflits de dates
- Validation des données

## Structure

```
booking/
├── model/
│   └── booking.model.ts                    # Modèle Mongoose avec enums
├── dto/
│   ├── request/
│   │   ├── create-reservation.dto.ts       # DTO pour créer une réservation
│   │   ├── create-visit.dto.ts             # DTO pour créer une visite
│   │   ├── update-booking.dto.ts           # DTO pour mettre à jour
│   │   └── booking-filters.dto.ts          # DTO pour les filtres
│   └── response/
│       ├── booking.dto.ts                  # DTO de réponse basique
│       └── booking-with-details.dto.ts     # DTO avec détails complets
├── repository/
│   └── booking.repository.ts               # Couche d'accès aux données
├── service/
│   └── booking.service.ts                  # Logique métier
├── mapper/
│   └── booking.mapper.ts                   # Transformation des données
├── controller/
│   └── booking.controller.ts               # Contrôleur REST
├── booking.module.ts                       # Module principal
└── index.ts                                # Exports
```

## Endpoints

### Réservations

#### POST /bookings/reservations
Créer une nouvelle réservation

**Body:**
```json
{
  "publication": "507f1f77bcf86cd799439011",
  "startDate": "2024-02-01T00:00:00.000Z",
  "endDate": "2024-02-03T00:00:00.000Z",
  "notes": "Réservation pour le weekend",
  "status": "pending"
}
```

**Réponse:**
```json
{
  "id": "507f1f77bcf86cd799439012",
  "type": "reservation",
  "visitor": "507f1f77bcf86cd799439013",
  "publication": "507f1f77bcf86cd799439011",
  "status": "pending",
  "startDate": "2024-02-01T00:00:00.000Z",
  "endDate": "2024-02-03T00:00:00.000Z",
  "notes": "Réservation pour le weekend",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### Visites

#### POST /bookings/visits
Créer une nouvelle visite

**Body:**
```json
{
  "publication": "507f1f77bcf86cd799439011",
  "date": "2024-02-01T14:00:00.000Z",
  "notes": "Visite de l'appartement",
  "status": "pending"
}
```

**Réponse:**
```json
{
  "id": "507f1f77bcf86cd799439012",
  "type": "visit",
  "visitor": "507f1f77bcf86cd799439013",
  "publication": "507f1f77bcf86cd799439011",
  "status": "pending",
  "startDate": "2024-02-01T14:00:00.000Z",
  "endDate": "2024-02-01T14:00:00.000Z",
  "date": "2024-02-01T14:00:00.000Z",
  "notes": "Visite de l'appartement",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### Consultation

#### GET /bookings
Récupérer les réservations/visites avec filtres

**Query Parameters:**
- `type`: reservation | visit
- `status`: pending | confirmed | cancelled | completed | rejected
- `publication`: ID de la publication
- `visitor`: ID du visiteur
- `startDate`: Date de début (ISO)
- `endDate`: Date de fin (ISO)
- `date`: Date spécifique (ISO)
- `page`: Numéro de page (défaut: 1)
- `limit`: Nombre d'éléments par page (défaut: 10)

#### GET /bookings/my-bookings
Récupérer les réservations/visites de l'utilisateur connecté

#### GET /bookings/publication/:publicationId
Récupérer les réservations/visites d'une publication

#### GET /bookings/:id
Récupérer une réservation/visite par ID

### Gestion des statuts

#### PUT /bookings/:id/confirm
Confirmer une réservation/visite

**Body:**
```json
{
  "agentNotes": "Réservation confirmée, clés disponibles"
}
```

#### PUT /bookings/:id/cancel
Annuler une réservation/visite

#### PUT /bookings/:id/complete
Marquer comme terminée

#### PUT /bookings/:id/reject
Rejeter une réservation/visite

### Statistiques

#### GET /bookings/stats/overview
Statistiques générales

**Réponse:**
```json
{
  "totalBookings": 150,
  "totalReservations": 80,
  "totalVisits": 70,
  "pendingBookings": 25,
  "confirmedBookings": 100,
  "completedBookings": 20,
  "cancelledBookings": 5
}
```

#### GET /bookings/stats/visitor/:visitorId
Nombre de réservations/visites d'un visiteur

#### GET /bookings/stats/publication/:publicationId
Nombre de réservations/visites d'une publication

### Disponibilité

#### GET /bookings/availability/:publicationId
Vérifier la disponibilité d'une publication

**Query Parameters:**
- `startDate`: Date de début (requis)
- `endDate`: Date de fin (requis)

**Réponse:**
```json
{
  "available": true
}
```

## Statuts des réservations/visites

- **PENDING**: En attente de confirmation
- **CONFIRMED**: Confirmée par l'agent
- **CANCELLED**: Annulée
- **COMPLETED**: Terminée
- **REJECTED**: Rejetée

## Types de booking

- **RESERVATION**: Réservation pour une période
- **VISIT**: Visite à une date spécifique

## Validation des données

### Réservations
- La date de début doit être antérieure à la date de fin
- Les dates ne peuvent pas être dans le passé
- Vérification de la disponibilité automatique

### Visites
- La date de visite ne peut pas être dans le passé
- Vérification de la disponibilité automatique

## Gestion des conflits

Le système vérifie automatiquement les conflits de dates :
- Empêche les réservations/visites qui se chevauchent
- Prend en compte les réservations/visites annulées ou rejetées
- Permet la modification des dates existantes

## Sécurité

- Authentification JWT requise pour tous les endpoints
- Les utilisateurs ne peuvent accéder qu'à leurs propres réservations/visites
- Validation des IDs MongoDB
- Protection contre les injections

## Base de données

### Collection: `bookings`

```javascript
{
  _id: ObjectId,
  type: String,           // "reservation" | "visit"
  visitor: ObjectId,      // Référence vers Visitor
  publication: ObjectId,  // Référence vers Publication
  status: String,         // "pending" | "confirmed" | "cancelled" | "completed" | "rejected"
  startDate: Date,        // Date de début
  endDate: Date,          // Date de fin
  date: Date,             // Date spécifique (pour les visites)
  notes: String,          // Notes du visiteur
  agentNotes: String,     // Notes de l'agent
  confirmedAt: Date,      // Date de confirmation
  cancelledAt: Date,      // Date d'annulation
  completedAt: Date,      // Date de fin
  createdAt: Date,
  updatedAt: Date
}
```

### Index
- `{ visitor: 1, createdAt: -1 }` - Recherche par visiteur
- `{ publication: 1, startDate: 1, endDate: 1 }` - Vérification disponibilité
- `{ status: 1, type: 1 }` - Filtrage par statut et type

## Intégration

Le module s'intègre avec :
- **PublicationModule**: Vérification de l'existence des publications
- **VisitorModule**: Gestion des visiteurs
- **AgentModule**: Gestion des agents pour les notes

## Gestion des erreurs

- **400 Bad Request**: Données invalides (dates, etc.)
- **404 Not Found**: Réservation/visite non trouvée
- **409 Conflict**: Publication non disponible
- **401 Unauthorized**: Token invalide
