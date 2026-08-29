# Services et DTOs API

Ce document décrit les nouveaux services et DTOs créés pour correspondre aux nouvelles API.

## Structure des fichiers

### Types (`src/types/`)

#### `user.ts`
Contient tous les types liés aux utilisateurs et à l'authentification :

- `IToken` - Interface pour les tokens d'authentification
- `IUserDto` - Interface de base pour les utilisateurs
- `IAgentDto` - Interface pour les agents (étend IUserDto)
- `IVisiteurDto` - Interface pour les visiteurs (étend IUserDto)
- `IAgencyDto` - Interface pour les agences
- `LoginDto` - DTO pour la connexion
- `OtpDto` - DTO pour la vérification OTP
- `ICreateUser` - DTO pour la création d'utilisateur
- `ICreateAgent` - DTO pour la création d'agent
- `ICreateVisiteur` - DTO pour la création de visiteur
- `AuthResponse` - Réponse d'authentification
- `LoginResponse` - Réponse de connexion

#### `property.ts`
Contient tous les types liés aux propriétés et publications :

- `LocalisationDto` - Interface pour la localisation
- `IPropertyDto` - Interface pour les propriétés
- `ICreatePropertyDto` - DTO pour la création de propriété
- `IProjectDto` - Interface pour les projets immobiliers
- `ICreateProjectDto` - DTO pour la création de projet
- `IPublicationDto` - Interface pour les publications
- `ICreatePublicationDto` - DTO pour la création de publication
- `ICommentDto` - Interface pour les commentaires
- `ICreateCommentDto` - DTO pour la création de commentaire
- `IFavoriteDto` - Interface pour les favoris
- `ICreateFavoriteDto` - DTO pour la création de favori
- `IPropertyTypeDto` - Interface pour les types de propriétés
- `ICreatePropertyTypeDto` - DTO pour la création de types de propriétés

### Services (`src/service/`)

#### Services d'authentification

##### `visiteur-auth.service.ts`
Service pour l'authentification des visiteurs :
- `registerVisiteur()` - Inscription d'un visiteur
- `verifyOtpVisiteur()` - Vérification OTP pour inscription
- `loginVisiteur()` - Connexion d'un visiteur
- `verifyOtpLoginVisiteur()` - Vérification OTP pour connexion

##### `agent-auth.service.ts`
Service pour l'authentification des agents :
- `registerAgent()` - Inscription d'un agent
- `verifyOtpAgent()` - Vérification OTP pour inscription
- `loginAgent()` - Connexion d'un agent
- `verifyOtpLoginAgent()` - Vérification OTP pour connexion

#### Services d'API

##### `property-api.service.ts`
Service pour les propriétés :
- `createProperty()` - Créer une propriété
- `getProperties()` - Récupérer toutes les propriétés
- `getProperty()` - Récupérer une propriété par ID
- `updateProperty()` - Mettre à jour une propriété
- `deleteProperty()` - Supprimer une propriété

##### `project-api.service.ts`
Service pour les projets immobiliers :
- `createProject()` - Créer un projet
- `getProjects()` - Récupérer tous les projets
- `getProject()` - Récupérer un projet par ID
- `updateProject()` - Mettre à jour un projet
- `deleteProject()` - Supprimer un projet

##### `publication-api.service.ts`
Service pour les publications :
- `createPublication()` - Créer une publication
- `getPublications()` - Récupérer toutes les publications
- `getPublication()` - Récupérer une publication par ID
- `updatePublication()` - Mettre à jour une publication
- `deletePublication()` - Supprimer une publication
- `createComment()` - Ajouter un commentaire
- `getPublicationComments()` - Récupérer les commentaires d'une publication
- `addToFavorites()` - Ajouter aux favoris
- `removeFromFavorites()` - Retirer des favoris
- `getPublicationFavorites()` - Récupérer les favoris d'une publication

##### `agency-api.service.ts`
Service pour les agences :
- `getAgencies()` - Récupérer toutes les agences
- `getAgency()` - Récupérer une agence par ID
- `createAgencyApi()` - Créer une agence
- `updateAgencyApi()` - Mettre à jour une agence
- `deleteAgencyApi()` - Supprimer une agence
- `getMyAgency()` - Récupérer mon agence

##### `property-type-api.service.ts`
Service pour les types de propriétés :
- `getPropertyTypes()` - Récupérer tous les types de propriétés
- `getPropertyType()` - Récupérer un type de propriété par ID
- `createPropertyTypeApi()` - Créer un type de propriété
- `updatePropertyTypeApi()` - Mettre à jour un type de propriété
- `deletePropertyTypeApi()` - Supprimer un type de propriété

### Hooks (`src/hooks/`)

#### Hooks d'authentification

##### `useVisiteurAuth.ts`
Hook pour l'authentification des visiteurs avec gestion d'état.

##### `useAgentAuth.ts`
Hook pour l'authentification des agents avec gestion d'état.

#### Hooks d'API

##### `usePropertyApi.ts`
Hook pour les propriétés avec gestion d'état et liste automatique.

##### `usePublicationApi.ts`
Hook pour les publications avec gestion d'état, commentaires et favoris.

##### `useAgencyApi.ts`
Hook pour les agences avec gestion d'état et liste automatique.

##### `usePropertyTypeApi.ts`
Hook pour les types de propriétés avec gestion d'état et liste automatique.

## Utilisation

### Exemple d'inscription d'un visiteur

```typescript
import { useVisiteurAuth } from '@/hooks/auth/useVisiteurAuth';

const { register, verifyOtp, loading, error } = useVisiteurAuth();

const handleRegister = async () => {
  const visiteurData = {
    nom: "Dupont",
    prenoms: "Jean",
    email: "jean.dupont@example.com",
    phone: "0123456789",
    password: "motdepasse123"
  };

  const response = await register(visiteurData);
  if (response) {
    // OTP envoyé par email
    console.log(response.message);
  }
};
```

### Exemple de création d'une propriété

```typescript
import { usePropertyApi } from '@/hooks/property/usePropertyApi';

const { create, loading, error } = usePropertyApi();

const handleCreateProperty = async () => {
  const propertyData = {
    nom: "Villa moderne avec piscine",
    description: "Magnifique villa 4 chambres avec piscine",
    typePropriete: "64f8a1b2c3d4e5f6a7b8c9d0",
    enable: true,
    nombreChambres: 4,
    nombreSallesBain: 3,
    nombreSallesDouche: 2,
    nombreParking: 2,
    contientPiscine: true,
    contientJacuzzi: true,
    surfaceHabitable: 180,
    surfaceTotale: 250,
    anneeConstruction: 2020,
    nombreNiveaux: 2,
    commodites: ["64f8a1b2c3d4e5f6a7b8c9d1"],
    photos: ["https://example.com/photo1.jpg"],
    thumbnails: ["https://example.com/thumb1.jpg"],
    localisation: {
      placeId: "ChIJHd38FPbrwQ8R8-qEbGtIYlM",
      name: "Playce Palmeraie",
      subtitle: "Abidjan, Côte d'Ivoire",
      formattedAddress: "Abidjan, Côte d'Ivoire",
      latitude: 5.3723961,
      longitude: -3.9335267999999997,
      city: "Abidjan",
      subLocality: "Cocody",
      country: "Côte d'Ivoire",
      areas: ["Cocody"],
      googleMapsUri: "https://maps.google.com/",
      timeZone: "Africa/Abidjan"
    },
    agent: "64f8a1b2c3d4e5f6a7b8c9d3",
    agency: "64f8a1b2c3d4e5f6a7b8c9d4"
  };

  const property = await create(propertyData);
  if (property) {
    console.log("Propriété créée:", property.id);
  }
};
```

### Exemple de création d'une publication

```typescript
import { usePublicationApi } from '@/hooks/publication/usePublicationApi';

const { create, loading, error } = usePublicationApi();

const handleCreatePublication = async () => {
  const publicationData = {
    propertyId: "64f8a1b2c3d4e5f6a7b8c9d5",
    agentId: "64f8a1b2c3d4e5f6a7b8c9d3",
    agencyId: "64f8a1b2c3d4e5f6a7b8c9d4",
    prix: 75000000,
    modeFacturation: "mois",
    type: "maison en vente",
    enable: true,
    featured: true,
    priority: 1,
    tags: ["luxe", "cocody", "piscine", "4 chambres"]
  };

  const publication = await create(publicationData);
  if (publication) {
    console.log("Publication créée:", publication.id);
  }
};
```

### Exemple de gestion d'agence

```typescript
import { useAgencyApi } from '@/hooks/agency/useAgencyApi';

const { create, fetchAll, fetchMyAgency, loading, error } = useAgencyApi();

const handleCreateAgency = async () => {
  const agencyData = {
    nom: "Agence Immobilière Premium",
    description: "Agence spécialisée dans l'immobilier de luxe",
    email: "contact@agence-premium.com",
    phone: "0123456789",
    enable: true
  };

  const agency = await create(agencyData);
  if (agency) {
    console.log("Agence créée:", agency.id);
  }
};

const handleGetMyAgency = async () => {
  const myAgency = await fetchMyAgency();
  if (myAgency) {
    console.log("Mon agence:", myAgency.nom);
  }
};
```

### Exemple de gestion des types de propriétés

```typescript
import { usePropertyTypeApi } from '@/hooks/property/usePropertyTypeApi';

const { create, fetchAll, loading, error } = usePropertyTypeApi();

const handleCreatePropertyType = async () => {
  const propertyTypeData: ICreatePropertyTypeDto = {
    nom: "Appartement",
    description: "Type de propriété pour les appartements",
    enable: true,
    restricted_fields: ["surfaceTotale"],
    required_fields: ["nombreChambres", "surfaceHabitable"]
  };

  const propertyType = await create(propertyTypeData);
  if (propertyType) {
    console.log("Type de propriété créé:", propertyType.id);
  }
};

const handleGetPropertyTypes = async () => {
  const propertyTypes = await fetchAll();
  if (propertyTypes) {
    console.log("Types de propriétés:", propertyTypes.length);
  }
};
```
```

## Endpoints mis à jour

Les endpoints ont été mis à jour dans `src/lib/api/endpoints.ts` pour inclure :

- `VISITEURS_AUTH` - `/api/v1/visiteurs/auth`
- `AGENTS_AUTH` - `/api/v1/agents/auth`
- `PROPERTIES_API` - `/api/v1/properties`
- `PROJECTS_API` - `/api/v1/projects`
- `PUBLICATIONS_API` - `/api/v1/publications`
- `PUBLICATION_COMMENTS` - `/api/v1/publications/{id}/comments`
- `PUBLICATION_FAVORITES` - `/api/v1/publications/{id}/favorites`

## Notes importantes

1. Tous les services utilisent la directive `'use server'` pour Next.js 13+
2. Les hooks incluent la gestion d'état (loading, error)
3. Tous les services retournent des réponses typées avec `APIResponse<T>`
4. Les erreurs sont gérées de manière cohérente dans tous les services
5. Les nouveaux types sont compatibles avec les types existants
