# Module Codes Promo - Booking

## 📝 Description

Le système de codes promo permet de créer et gérer des codes de réduction pour les réservations et visites. Il offre une flexibilité complète pour différents types de réductions avec des règles d'éligibilité avancées.

## 🚀 Fonctionnalités

### 🎯 Types de Codes Promo
- ✅ **Pourcentage** : Réduction en pourcentage (ex: 20% de réduction)
- ✅ **Montant fixe** : Réduction d'un montant fixe (ex: 50€ de réduction)
- ✅ **Visite gratuite** : Visite entièrement gratuite

### 🔧 Gestion Avancée
- ✅ **Dates de validité** : Période d'activation/désactivation
- ✅ **Limite d'utilisations** : Nombre maximum d'utilisations par code
- ✅ **Publications éligibles** : Restriction à certaines publications
- ✅ **Visiteurs éligibles** : Restriction à certains visiteurs
- ✅ **Montant minimum** : Valeur minimum de réservation requise
- ✅ **Réduction maximum** : Plafond de réduction
- ✅ **Nouveaux visiteurs** : Codes réservés aux nouveaux visiteurs

### 📊 Suivi et Statistiques
- ✅ **Historique d'utilisation** : Traçabilité complète
- ✅ **Statistiques par code** : Utilisations, montants économisés
- ✅ **Statistiques globales** : Vue d'ensemble
- ✅ **Nettoyage automatique** : Expiration automatique

## 🏗️ Architecture

```
src/api/booking/
├── model/
│   ├── promo-code.model.ts           # Modèle des codes promo
│   └── promo-code-usage.model.ts     # Modèle des utilisations
├── dto/request/
│   ├── create-promo-code.dto.ts      # Création de code promo
│   ├── update-promo-code.dto.ts      # Mise à jour de code promo
│   └── validate-promo-code.dto.ts    # Validation de code promo
├── dto/response/
│   ├── promo-code.dto.ts             # Réponse code promo
│   └── promo-code-validation.dto.ts  # Réponse validation
├── repository/
│   └── promo-code.repository.ts      # Opérations DB
├── service/
│   └── promo-code.service.ts         # Logique métier
├── controller/
│   └── promo-code.controller.ts      # Endpoints REST
├── mapper/
│   └── promo-code.mapper.ts          # Transformation des données
└── PROMO_CODES_README.md             # Cette documentation
```

## 📊 Modèles de Données

### PromoCodeEntity
```typescript
{
  code: string;                        // Code unique (ex: "WELCOME20")
  name: string;                        // Nom du code (ex: "Bienvenue 20%")
  description: string;                 // Description
  type: PromoCodeType;                 // PERCENTAGE, FIXED_AMOUNT, FREE_VISIT
  value: number;                       // Valeur (%, montant, etc.)
  maxUses: number;                     // Utilisations maximum
  currentUses: number;                 // Utilisations actuelles
  validFrom: Date;                     // Date de début de validité
  validUntil: Date;                    // Date de fin de validité
  status: PromoCodeStatus;             // ACTIVE, INACTIVE, EXPIRED
  applicablePublications: ObjectId[];  // Publications éligibles
  applicableVisitors: ObjectId[];      // Visiteurs éligibles
  minimumBookingValue: number;         // Montant minimum requis
  maximumDiscount: number;             // Réduction maximum
  isFirstTimeOnly: boolean;            // Nouveaux visiteurs uniquement
  createdBy: string;                   // Créateur du code
  activatedAt: Date;                   // Date d'activation
  deactivatedAt: Date;                 // Date de désactivation
}
```

### PromoCodeUsageEntity
```typescript
{
  promoCode: ObjectId;                 // Référence au code promo
  booking: ObjectId;                   // Référence à la réservation
  visitor: ObjectId;                   // Référence au visiteur
  originalAmount: number;              // Montant original
  discountAmount: number;              // Montant de la réduction
  finalAmount: number;                 // Montant final
  promoCodeName: string;               // Snapshot du nom
  promoCodeType: string;               // Snapshot du type
  promoCodeValue: number;              // Snapshot de la valeur
  visitorName: string;                 // Snapshot du visiteur
  visitorEmail: string;                // Snapshot de l'email
  usedAt: Date;                        // Date d'utilisation
}
```

## 🔌 Endpoints API

### 🔐 Authentification
Tous les endpoints nécessitent une authentification JWT.

### 📝 Gestion des Codes Promo

#### `POST /promo-codes`
Créer un nouveau code promo
```json
{
  "code": "WELCOME20",
  "name": "Bienvenue 20%",
  "description": "20% de réduction pour les nouveaux visiteurs",
  "type": "percentage",
  "value": 20,
  "maxUses": 100,
  "validFrom": "2024-01-01T00:00:00.000Z",
  "validUntil": "2024-12-31T23:59:59.000Z",
  "minimumBookingValue": 100,
  "maximumDiscount": 50,
  "isFirstTimeOnly": true
}
```

#### `GET /promo-codes`
Récupérer tous les codes promo
```
GET /promo-codes?page=1&limit=10
```

#### `GET /promo-codes/active`
Récupérer les codes promo actifs
```
GET /promo-codes/active?page=1&limit=10
```

#### `GET /promo-codes/:id`
Récupérer un code promo par ID

#### `GET /promo-codes/code/:code`
Récupérer un code promo par son code
```
GET /promo-codes/code/WELCOME20
```

#### `PUT /promo-codes/:id`
Mettre à jour un code promo
```json
{
  "name": "Bienvenue 25%",
  "value": 25,
  "maximumDiscount": 75
}
```

#### `PUT /promo-codes/:id/activate`
Activer un code promo

#### `PUT /promo-codes/:id/deactivate`
Désactiver un code promo

#### `DELETE /promo-codes/:id`
Supprimer un code promo

### 🔍 Validation et Utilisation

#### `POST /promo-codes/validate`
Valider un code promo
```json
{
  "code": "WELCOME20",
  "publication": "507f1f77bcf86cd799439011",
  "bookingAmount": 150
}
```

**Réponse de validation :**
```json
{
  "isValid": true,
  "promoCodeId": "507f1f77bcf86cd799439012",
  "promoCodeName": "Bienvenue 20%",
  "promoCodeType": "percentage",
  "promoCodeValue": 20,
  "originalAmount": 150,
  "discountAmount": 30,
  "finalAmount": 120,
  "message": "Code promo valide ! Réduction de 30€ appliquée"
}
```

### 📊 Consultation et Statistiques

#### `GET /promo-codes/my-usage`
Historique d'utilisation par l'utilisateur
```
GET /promo-codes/my-usage?page=1&limit=10
```

#### `GET /promo-codes/:id/usage`
Historique d'utilisation d'un code promo
```
GET /promo-codes/507f1f77bcf86cd799439012/usage?page=1&limit=10
```

#### `GET /promo-codes/stats/overview`
Statistiques globales
```json
{
  "totalPromoCodes": 25,
  "activePromoCodes": 15,
  "inactivePromoCodes": 5,
  "expiredPromoCodes": 5,
  "totalUses": 150
}
```

#### `GET /promo-codes/:id/stats`
Statistiques d'un code promo
```json
{
  "promoCode": { /* détails du code */ },
  "usageCount": 45,
  "totalDiscount": 1250,
  "remainingUses": 55
}
```

### 🧹 Maintenance

#### `POST /promo-codes/cleanup/expired`
Nettoyer les codes promo expirés
```json
{
  "cleanedCount": 3
}
```

## 🛡️ Validation et Sécurité

### Règles de Validation
- **Code unique** : Pas de doublon de codes
- **Dates cohérentes** : `validFrom < validUntil`
- **Pourcentage** : Entre 0 et 100%
- **Montant fixe** : Valeur positive
- **Publications** : Vérification de l'existence
- **Limite d'utilisation** : Respect du `maxUses`

### Règles d'Éligibilité
- **Statut actif** : Code en statut `ACTIVE`
- **Période valide** : Date actuelle entre `validFrom` et `validUntil`
- **Utilisation unique** : Un visiteur ne peut utiliser un code qu'une fois
- **Limite d'utilisation** : `currentUses < maxUses`
- **Nouveaux visiteurs** : Vérification si `isFirstTimeOnly`
- **Publications éligibles** : Vérification de la liste des publications
- **Visiteurs éligibles** : Vérification de la liste des visiteurs
- **Montant minimum** : `bookingAmount >= minimumBookingValue`

### Calcul des Reductions
1. **Pourcentage** : `discount = (bookingAmount * value) / 100`
2. **Montant fixe** : `discount = value`
3. **Visite gratuite** : `discount = bookingAmount`
4. **Limite maximum** : `discount = min(discount, maximumDiscount)`
5. **Limite montant** : `discount = min(discount, bookingAmount)`

## 📈 Exemples d'Utilisation

### Créer un code promo pour nouveaux visiteurs
```bash
curl -X POST http://localhost:3000/promo-codes \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "NEWUSER50",
    "name": "Nouveau visiteur 50€",
    "description": "50€ de réduction pour les nouveaux visiteurs",
    "type": "fixed_amount",
    "value": 50,
    "maxUses": 200,
    "validFrom": "2024-01-01T00:00:00.000Z",
    "validUntil": "2024-12-31T23:59:59.000Z",
    "minimumBookingValue": 200,
    "isFirstTimeOnly": true
  }'
```

### Valider un code promo
```bash
curl -X POST http://localhost:3000/promo-codes/validate \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "NEWUSER50",
    "publication": "507f1f77bcf86cd799439011",
    "bookingAmount": 250
  }'
```

### Récupérer les statistiques
```bash
curl -X GET http://localhost:3000/promo-codes/stats/overview \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🎯 Cas d'Usage

### 🆕 Campagne Nouveaux Visiteurs
- Code : `WELCOME20`
- Type : Pourcentage 20%
- Limite : Nouveaux visiteurs uniquement
- Montant minimum : 100€
- Réduction maximum : 50€

### 🎉 Promotion Saisonnière
- Code : `SUMMER2024`
- Type : Montant fixe 75€
- Limite : Tous les visiteurs
- Publications : Sélection spécifique
- Période : Juin-Septembre 2024

### 🏠 Visite Gratuite
- Code : `FREEVISIT`
- Type : Visite gratuite
- Limite : Une utilisation par visiteur
- Montant minimum : 50€

## 🔧 Intégration avec Booking

Le service `PromoCodeService` peut être injecté dans `BookingService` pour :

1. **Valider les codes** avant création de réservation
2. **Appliquer les réductions** lors de la création
3. **Enregistrer l'utilisation** après création
4. **Calculer les montants** finaux

### Exemple d'intégration
```typescript
// Dans BookingService
async createReservationWithPromoCode(
  createReservationDto: CreateReservationDto,
  promoCode: string,
  visitorId: string
): Promise<BookingDto> {
  // 1. Valider le code promo
  const validation = await this.promoCodeService.validateCode({
    code: promoCode,
    publication: createReservationDto.publication,
    bookingAmount: calculateBookingAmount(createReservationDto)
  }, visitorId);

  if (!validation.isValid) {
    throw new BadRequestException(validation.message);
  }

  // 2. Créer la réservation avec le montant réduit
  const booking = await this.createReservation(createReservationDto, visitorId);

  // 3. Appliquer le code promo
  await this.promoCodeService.applyCode(
    validation.promoCodeId,
    booking.id,
    visitorId,
    visitorName,
    visitorEmail,
    validation.originalAmount,
    validation.discountAmount,
    validation.finalAmount
  );

  return booking;
}
```

## 🚀 Avantages

### Pour les Visiteurs
- ✅ Réductions attractives
- ✅ Codes personnalisés
- ✅ Transparence des conditions
- ✅ Historique des utilisations

### Pour les Agents
- ✅ Gestion flexible des promotions
- ✅ Contrôle des coûts
- ✅ Statistiques détaillées
- ✅ Campagnes ciblées

### Pour l'Administration
- ✅ Traçabilité complète
- ✅ Performance mesurable
- ✅ Maintenance automatisée
- ✅ Évolutivité du système

## 📝 Notes de Développement

### Bonnes Pratiques
- Validation stricte des données d'entrée
- Logging des actions importantes
- Gestion des erreurs appropriée
- Index optimisés pour les performances

### Performance
- Index sur les champs fréquemment utilisés
- TTL automatique pour l'expiration
- Agrégations optimisées pour les statistiques
- Pagination pour les listes

### Évolutivité
- Architecture modulaire
- Séparation claire des responsabilités
- API extensible pour de futures fonctionnalités
- Support de nouveaux types de réductions
