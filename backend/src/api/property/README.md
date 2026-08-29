# Module Property avec Projets Immobiliers

Ce module gère les propriétés, types de propriétés, commodités et maintenant les **projets immobiliers** avec leurs items.

## Structure

### Modèles existants
- **PropertyEntity** : Propriétés individuelles
- **PropertyTypeEntity** : Types de propriétés (Appartement, Villa, etc.)
- **PropertyAmnetyEntity** : Commodités des propriétés

### Nouveaux modèles - Projets
- **ProjectEntity** : Projets immobiliers principaux
- **ProjectItemEntity** : Items individuels dans un projet (utilise PropertyTypeEntity)

## Schéma des Projets (db.yaml)

```yaml
## projet immobilier :
- nom
- description
- enable
- Photos
- items : 
    - description
    - prix
    - photos / plans
    - type de propriete
    - caracteristiques
```

## APIs Projets

### Projets principaux (`/projects`)

#### Créer un projet
```http
POST /projects
Authorization: Bearer <token>
Content-Type: application/json

{
  "nom": "Résidence Les Palmiers",
  "description": "Projet résidentiel moderne avec commodités",
  "enable": true,
  "contents": ["base64_image1", "base64_image2"], // Photos du projet
  "items": [
    {
      "description": "Appartement F3 avec terrasse",
      "prix": 85000000,
      "typePropriete": "property_type_id",
      "contents_photos": ["base64_photo1"],
      "contents_plans": ["base64_plan1"],
      "nombreChambres": 3,
      "nombreSallesBain": 2,
      "surfaceHabitable": 95
    }
  ]
}
```

#### Récupérer tous les projets
```http
GET /projects?page=1&limit=10&search=palmiers
```

#### Récupérer un projet
```http
GET /projects/:id
GET /projects/by-name/:nom
```

#### Mettre à jour un projet
```http
PATCH /projects/:id
Authorization: Bearer <token>

{
  "nom": "Nouveau nom",
  "description": "Nouvelle description",
  "contents": ["nouvelle_image_base64"]
}
```

#### Gestion des items dans un projet
```http
POST /projects/:projectId/items/:itemId    # Ajouter un item
DELETE /projects/:projectId/items/:itemId  # Retirer un item
```

#### Autres endpoints
```http
GET /projects/enabled     # Projets actifs (version light)
GET /projects/search?q=terme&page=1&limit=10
GET /projects/stats       # Statistiques
DELETE /projects/:id      # Désactiver (soft delete)
DELETE /projects/:id/permanent  # Supprimer définitivement
```

### Items de projet (`/project-items`)

#### Créer un item
```http
POST /project-items
Authorization: Bearer <token>

{
  "description": "Villa avec piscine",
  "prix": 150000000,
  "typePropriete": "property_type_id",
  "contents_photos": ["base64_photo1", "base64_photo2"],
  "contents_plans": ["base64_plan1"],
  "nombreChambres": 4,
  "nombreSallesBain": 3,
  "contientPiscine": true,
  "surfaceHabitable": 180,
  "surfaceTotale": 250
}
```

#### Autres endpoints items
```http
GET /project-items?page=1&limit=10&search=villa
GET /project-items/:id
GET /project-items/by-type/:typeId
PATCH /project-items/:id
DELETE /project-items/:id
GET /project-items/search?q=terme
GET /project-items/stats
```

## Intégration MinIO

### Upload d'images
- **Projets** : Photos générales du projet (résolution 1200x800, qualité 90%)
- **Items** : Photos et plans séparés (résolution 800x600, qualité 85%)
- **Format** : Conversion automatique en JPEG avec optimisation Sharp
- **Nommage** : `project_nom_projet_1.jpg`, `project_item_description_photo_1.jpg`

### Gestion des images
- Les images sont envoyées en base64 dans les champs `contents`, `contents_photos`, `contents_plans`
- Upload automatique vers MinIO lors de la création/mise à jour
- URLs stockées dans la base de données
- Ajout cumulatif lors des mises à jour (pas de remplacement)

## Caractéristiques des Items

Les items de projet héritent des mêmes caractéristiques que les propriétés :

```typescript
{
  nombreChambres?: number;
  nombreSallesBain?: number;
  nombreSallesDouche?: number;
  nombreParking?: number;
  contientPiscine: boolean;
  contientJacuzzi: boolean;
  surfaceHabitable?: number;
  surfaceTotale?: number;
  anneeConstruction?: number;
  nombreNiveaux?: number;
}
```

## Relations

- **ProjectEntity** → **ProjectItemEntity[]** (référence par ID)
- **ProjectItemEntity** → **PropertyTypeEntity** (référence)
- Utilisation des types de propriétés existants pour la cohérence

## Sécurité

- Routes de création/modification protégées par JWT (`AuthGuard('jwt')`)
- Routes de lecture publiques
- Validation complète des données avec `class-validator`
- Gestion d'erreurs appropriée (400, 404, 409)

## Pagination et Recherche

- Pagination standard avec `page` et `limit`
- Recherche textuelle sur nom/description (projets) et description (items)
- Versions light pour les listes (moins de données)
- Statistiques disponibles

## Workflow de Création

1. **Projet simple** : Créer le projet, puis ajouter des items séparément
2. **Projet complet** : Créer le projet avec ses items en une seule requête
3. **Gestion** : Ajouter/retirer des items, mettre à jour les informations

## Exemples d'utilisation

### Créer un projet résidentiel complet
```javascript
const projet = {
  nom: "Les Jardins de Cocody",
  description: "Résidence haut standing avec 50 logements",
  contents: [photoProjetBase64],
  items: [
    {
      description: "Studio moderne",
      prix: 35000000,
      typePropriete: "appartement_id",
      nombreChambres: 1,
      surfaceHabitable: 35
    },
    {
      description: "F4 avec balcon",
      prix: 95000000,
      typePropriete: "appartement_id", 
      nombreChambres: 4,
      nombreSallesBain: 2,
      surfaceHabitable: 110
    }
  ]
};
```

### Rechercher des projets avec piscine
```javascript
// Rechercher dans les items ayant une piscine
const itemsAvecPiscine = await fetch('/project-items?search=piscine');
```

Cette architecture permet une gestion complète des projets immobiliers tout en réutilisant les composants existants du module property pour maintenir la cohérence.
