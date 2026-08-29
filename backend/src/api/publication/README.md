# Module Publication

Ce module gère les **publications immobilières** avec une architecture de **snapshots** pour garantir l'indépendance totale des autres modules.

## 🏗️ Architecture Snapshot

### Principe
Chaque publication contient une **copie figée** (snapshot) des données de la propriété/projet au moment de la publication. Cela permet :
- ✅ **Indépendance totale** : Fonctionne même si les modules property/project sont indisponibles
- ✅ **Performance optimale** : Toutes les données dans une seule collection
- ✅ **Historique préservé** : Les publications gardent leur état original
- ✅ **Évolutivité** : Facile d'ajouter de nouveaux types

## 📋 Schéma (db.yaml)

```yaml
## Publication :
- property (optionnel) (snapshot de la propriete,  (id, nom , descripition , thumbnails , type de propriete , quelques caracteristiques, localistion, nombre de vues ))
- projet immobilier (optionnel) (snapshot du projet immobilier,  (id, nom , descripition , thumbnails )) 
// ---  soit projet immobilier , soit property, pas les deux dans une publication
- agent
- agency (optionnel)
- prix (et mode de facturation - jour - mois - annee)
- Type (Enum)
    - maison en vente
    - maison en location
    - projet immobilier
    - residence 
- enable
- createdAt
- updatedAt
```

## 📊 Modèle de Données

### PublicationEntity
```typescript
{
  id: string;
  
  // Snapshots (mutuellement exclusifs)
  property?: PropertySnapshotObject;      // Snapshot propriété
  projetImmobilier?: ProjectSnapshotObject; // Snapshot projet
  
  // Acteurs (snapshots aussi)
  agent: AgentObject;                     // Agent (obligatoire)
  agency?: AgencyObject;                  // Agence (optionnel)
  
  // Informations commerciales
  prix: number;                           // Prix de la publication
  modeFacturation: 'jour' | 'mois' | 'annee';
  
  // Classification
  type: 'maison en vente' | 'maison en location' | 'projet immobilier' | 'residence';
  
  // État et visibilité
  enable: boolean;
  featured: boolean;                      // Publication en vedette
  priority: number;                       // Priorité d'affichage
  tags: string[];                         // Tags pour la recherche
  
  // Métriques d'engagement
  nombreVues: number;
  nombreFavoris: number;
  nombreContacts: number;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}
```

### Snapshots Objects

#### PropertySnapshotObject
```typescript
{
  id: string;
  nom: string;
  description: string;
  thumbnails: string[];
  typePropriete: { id: string; nom: string; description?: string };
  localisation: { ville?: string; commune?: string; quartier?: string; adresse?: string };
  nombreChambres?: number;
  nombreSallesBain?: number;
  surfaceHabitable?: number;
  contientPiscine?: boolean;
  nombreVues: number;
  createdAt: Date;
}
```

#### ProjectSnapshotObject
```typescript
{
  id: string;
  nom: string;
  description: string;
  thumbnails: string[];
  itemsCount?: number;
  createdAt: Date;
}
```

## 🔌 APIs REST

### Créer une publication
```http
POST /publications
Authorization: Bearer <token>
Content-Type: application/json

{
  "propertyId": "property_id_here",      // OU projetImmobilierId (mutuellement exclusif)
  "projetImmobilierId": "project_id",    // OU propertyId (mutuellement exclusif)
  "agentId": "agent_id_here",
  "agencyId": "agency_id_here",          // Optionnel
  "prix": 85000000,
  "modeFacturation": "mois",
  "type": "maison en vente",
  "enable": true,
  "featured": false,
  "priority": 0,
  "tags": ["moderne", "piscine", "cocody"]
}
```

### Récupérer toutes les publications (avec filtres avancés)
```http
GET /publications?page=1&limit=10&search=villa&type=maison en vente&minPrice=50000000&maxPrice=150000000&tags=piscine,moderne&agentId=agent123&agencyId=agency456&featured=true
```

### Autres endpoints

#### Consultation
```http
GET /publications/:id                    # Détail d'une publication
GET /publications/enabled                # Publications actives (light)
GET /publications/featured?limit=5       # Publications en vedette
GET /publications/search?q=villa&page=1  # Recherche textuelle
```

#### Par acteur
```http
GET /publications/agent/:agentId?page=1&limit=10    # Publications d'un agent
GET /publications/agency/:agencyId?page=1&limit=10  # Publications d'une agence
```

#### Par type
```http
GET /publications/type/maison%20en%20vente?page=1   # Par type de publication
```

#### Statistiques
```http
GET /publications/stats                      # Statistiques globales
GET /publications/stats/agent/:agentId       # Stats d'un agent
GET /publications/stats/agency/:agencyId     # Stats d'une agence
```

#### Engagement
```http
POST /publications/:id/view              # Incrémenter les vues
POST /publications/:id/favorite          # Ajouter aux favoris
DELETE /publications/:id/favorite        # Retirer des favoris
POST /publications/:id/contact           # Incrémenter les contacts
```

#### Gestion
```http
PATCH /publications/:id                  # Mettre à jour (JWT requis)
DELETE /publications/:id                 # Désactiver (JWT requis)
DELETE /publications/:id/permanent       # Supprimer définitivement (JWT requis)
```

## 🔍 Recherche et Filtres

### Recherche textuelle
La recherche s'effectue sur :
- Nom et description de la propriété/projet
- Nom et prénom de l'agent
- Nom de l'agence
- Tags

### Filtres disponibles
- **Type** : `maison en vente`, `maison en location`, `projet immobilier`, `residence`
- **Prix** : `minPrice` et `maxPrice`
- **Agent/Agence** : `agentId`, `agencyId`
- **Visibilité** : `featured` (publications en vedette)
- **Tags** : Recherche par tags multiples
- **État** : `enable` (actif/inactif)

### Tri par défaut
1. Publications en vedette (`featured: true`)
2. Par priorité (`priority` desc)
3. Par date de création (`createdAt` desc)

## 📈 Métriques et Engagement

### Métriques automatiques
- **nombreVues** : Incrémenté via `POST /publications/:id/view`
- **nombreFavoris** : Géré via les endpoints favoris
- **nombreContacts** : Incrémenté quand un utilisateur contacte l'agent

### Statistiques disponibles
```javascript
// Exemple de réponse stats globales
{
  "maison en vente": {
    "count": 150,
    "enabled": 140,
    "totalViews": 15000,
    "totalFavorites": 800,
    "totalContacts": 300
  },
  "projet immobilier": {
    "count": 25,
    "enabled": 23,
    "totalViews": 5000,
    "totalFavorites": 200,
    "totalContacts": 100
  }
}
```

## 🔄 Workflow de Publication

### 1. Création d'une publication
```javascript
// L'agent sélectionne une propriété/projet existant
const publication = await fetch('/publications', {
  method: 'POST',
  headers: { 'Authorization': 'Bearer token', 'Content-Type': 'application/json' },
  body: JSON.stringify({
    propertyId: 'property_123',
    agentId: 'agent_456',
    agencyId: 'agency_789',
    prix: 95000000,
    modeFacturation: 'mois',
    type: 'maison en vente',
    tags: ['moderne', 'jardin', 'garage']
  })
});

// Le système :
// 1. Récupère les données de la propriété
// 2. Crée un snapshot figé
// 3. Récupère les données agent/agence
// 4. Crée la publication avec tous les snapshots
```

### 2. Consultation indépendante
```javascript
// Les publications peuvent être consultées même si :
// - Le module property est en maintenance
// - La propriété originale a été supprimée
// - L'agent a changé d'agence
// - Les données ont été modifiées

const publications = await fetch('/publications?featured=true&limit=10');
// Retourne toujours les données car elles sont dans les snapshots
```

### 3. Mise à jour
```javascript
// Seules les métadonnées de publication peuvent être mises à jour
// Les snapshots restent figés pour préserver l'historique
await fetch('/publications/pub_123', {
  method: 'PATCH',
  body: JSON.stringify({
    prix: 105000000,        // ✅ Modifiable
    featured: true,         // ✅ Modifiable
    tags: ['urgent'],       // ✅ Modifiable
    // property: { ... }    // ❌ Snapshot non modifiable
  })
});
```

## 🔒 Sécurité et Permissions

### Endpoints protégés (JWT requis)
- `POST /publications` - Création
- `PATCH /publications/:id` - Mise à jour
- `DELETE /publications/:id` - Suppression

### Endpoints publics
- `GET /publications` - Consultation (toutes les variations)
- `POST /publications/:id/view` - Métriques
- `POST /publications/:id/favorite` - Favoris

## 🎯 Cas d'Usage

### 1. Portail immobilier public
```javascript
// Afficher les dernières publications en vedette
const featured = await fetch('/publications/featured?limit=6');

// Recherche par critères
const results = await fetch('/publications?type=maison en vente&minPrice=50000000&maxPrice=100000000&tags=piscine');
```

### 2. Dashboard agent
```javascript
// Mes publications
const myPublications = await fetch('/publications/agent/agent_123');

// Mes statistiques
const myStats = await fetch('/publications/stats/agent/agent_123');
```

### 3. Dashboard agence
```javascript
// Publications de l'agence
const agencyPublications = await fetch('/publications/agency/agency_456');

// Performance de l'agence
const agencyStats = await fetch('/publications/stats/agency/agency_456');
```

## 🚀 Avantages de l'Architecture

### Indépendance
- ✅ Fonctionne sans les autres modules
- ✅ Pas de JOIN complexes
- ✅ Performance constante

### Simplicité
- ✅ Une seule collection MongoDB
- ✅ Données dénormalisées
- ✅ Requêtes simples et rapides

### Évolutivité
- ✅ Facile d'ajouter de nouveaux types
- ✅ Snapshots extensibles
- ✅ Métriques flexibles

### Historique
- ✅ État préservé au moment de publication
- ✅ Traçabilité complète
- ✅ Données cohérentes dans le temps

Cette architecture garantit une expérience utilisateur fluide et des performances optimales pour la consultation des publications immobilières.
