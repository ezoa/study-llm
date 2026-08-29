# Implémentation de l'Authentification Google - ProConnect

Ce document résume l'implémentation complète de l'authentification Google pour les visiteurs et agents dans l'application ProConnect.

## 🎯 Objectif

Permettre aux visiteurs et agents de se connecter à l'application ProConnect en utilisant leur compte Google, en adaptant le procédé existant du module user.

## 📁 Fichiers Créés/Modifiés

### Module Visiteur

#### Nouveaux Fichiers
- `backend/src/api/visiteur/service/visiteur-auth.service.ts` - Service d'authentification Google pour les visiteurs
- `backend/src/api/visiteur/controller/visiteur-google-auth.controller.ts` - Contrôleur pour l'authentification Google
- `backend/src/api/visiteur/GOOGLE_AUTH_README.md` - Documentation complète pour les visiteurs

#### Fichiers Modifiés
- `backend/src/api/visiteur/model/visiteur.model.ts` - Ajout des champs Google (googleId, picture, fromSocial, etc.)
- `backend/src/api/visiteur/visiteur.module.ts` - Intégration des nouveaux services et modules
- `backend/src/api/visiteur/index.ts` - Export des nouveaux composants

### Module Agent

#### Nouveaux Fichiers
- `backend/src/api/agent/service/agent-google-auth.service.ts` - Service d'authentification Google pour les agents
- `backend/src/api/agent/controller/agent-google-auth.controller.ts` - Contrôleur pour l'authentification Google
- `backend/src/api/agent/GOOGLE_AUTH_README.md` - Documentation complète pour les agents

#### Fichiers Modifiés
- `backend/src/api/agent/model/agent.model.ts` - Ajout des champs Google (googleId, picture, fromSocial, etc.)
- `backend/src/api/agent/agent.module.ts` - Intégration des nouveaux services et modules
- `backend/src/api/agent/index.ts` - Export des nouveaux composants

## 🚀 Endpoints Disponibles

### Visiteurs
```
GET  /visiteur/google-auth/login     - Démarrage de la connexion Google
GET  /visiteur/google-auth/verify    - Vérification et traitement
POST /visiteur/google-auth/api-login - Connexion API
```

### Agents
```
GET  /agent/google-auth/login        - Démarrage de la connexion Google
GET  /agent/google-auth/verify       - Vérification et traitement
POST /agent/google-auth/api-login    - Connexion API
```

## 🔧 Configuration Requise

### Variables d'Environnement
```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/visiteur/google-auth/verify
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=24h
JWT_REFRESH_SECRET=your_jwt_refresh_secret
JWT_REFRESH_EXPIRES_IN=7d
```

### Modules Dépendants
- `CustomPassportModule` - Stratégie Google OAuth
- `ProducerModule` - Gestion des événements
- `HtmlGeneratorModule` - Génération des pages HTML
- `JwtModule` - Génération des tokens JWT

## 🗄️ Modifications des Modèles

### VisiteurEntity
```typescript
// Nouveaux champs ajoutés
@Prop({ default: false })
fromSocial: boolean;

@Prop()
googleId: string;

@Prop()
picture: string;

@Prop()
lastConnexion: Date;

@Prop()
refreshToken: string;
```

### AgentEntity
```typescript
// Nouveaux champs ajoutés
@Prop({ default: false })
fromSocial: boolean;

@Prop()
googleId: string;

@Prop()
picture: string;

@Prop()
lastConnexion: Date;

@Prop()
refreshToken: string;
```

## 🔄 Flux d'Authentification

### 1. Connexion Web (Popup)
```
Utilisateur → Clic sur "Se connecter avec Google"
           ↓
Frontend → GET /{type}/google-auth/login
           ↓
Google → Page de connexion Google
           ↓
Utilisateur → Saisie des identifiants Google
           ↓
Google → GET /{type}/google-auth/verify (avec code)
           ↓
Backend → Vérification du code Google
           ↓
Backend → Création/Recherche de l'utilisateur
           ↓
Backend → Génération des tokens JWT
           ↓
Backend → Page HTML avec tokens
           ↓
Frontend → Récupération des tokens
           ↓
Frontend → Connexion réussie
```

### 2. Connexion API
```
Application → POST /{type}/google-auth/api-login
              ↓
Backend → Vérification du token Google
              ↓
Backend → Création/Recherche de l'utilisateur
              ↓
Backend → Génération des tokens JWT
              ↓
Application → Tokens JWT reçus
```

## 🔒 Sécurité Implémentée

### Mesures de Sécurité
1. **Validation des tokens Google** - Vérification de l'authenticité
2. **Génération de mots de passe sécurisés** - Mots de passe aléatoires pour les comptes Google
3. **Tokens JWT sécurisés** - Utilisation de secrets forts et expiration
4. **Validation des origines** - Vérification des domaines autorisés
5. **Événements de sécurité** - Logging des connexions et créations de comptes
6. **Gestion des permissions** - Distinction entre types d'utilisateurs

### Bonnes Pratiques
- Utilisation de HTTPS en production
- Validation des tokens côté serveur
- Implémentation de la révocation de tokens
- Surveillance des tentatives de connexion suspectes
- Maintenance des dépendances à jour

## 📱 Utilisation Frontend

### Exemple React/Next.js
```jsx
const handleGoogleLogin = (userType) => {
  const googleLoginUrl = `${process.env.NEXT_PUBLIC_API_URL}/${userType}/google-auth/login`;
  
  const popup = window.open(
    googleLoginUrl,
    'googleLogin',
    'width=500,height=600,scrollbars=yes,resizable=yes'
  );

  const handleMessage = (event) => {
    if (event.data && event.data.type === 'GOOGLE_LOGIN_SUCCESS') {
      localStorage.setItem('access_token', event.data.tokens.accessToken);
      localStorage.setItem('refresh_token', event.data.tokens.refreshToken);
      popup.close();
      window.location.href = `/${userType}/dashboard`;
    }
  };

  window.addEventListener('message', handleMessage);
};
```

### Exemple Mobile (React Native)
```javascript
const googleApiLogin = async (userType, googleToken) => {
  const response = await fetch(`/${userType}/google-auth/api-login`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${googleToken}`,
      'Content-Type': 'application/json'
    }
  });

  if (response.ok) {
    const tokens = await response.json();
    await AsyncStorage.setItem('access_token', tokens.accessToken);
    await AsyncStorage.setItem('refresh_token', tokens.refreshToken);
    return tokens;
  }
};
```

## 🔄 Intégration avec d'Autres Modules

### Module Booking
```javascript
// Après connexion Google réussie
const createBooking = async (bookingData) => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch('/booking', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(bookingData)
  });
  
  return response.json();
};
```

### Module Favorite
```javascript
// Ajouter une publication aux favoris
const addToFavorites = async (publicationId) => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch('/favorite', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ publicationId })
  });
  
  return response.json();
};
```

### Module Template
```javascript
// Envoyer un email de confirmation
const sendConfirmationEmail = async (templateData) => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch('/template/render', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      templateName: 'reservation-confirmation-fr',
      variables: templateData
    })
  });
  
  return response.json();
};
```

## 🐛 Dépannage

### Erreurs Communes
- **"Invalid Google Infos"** - Vérifier la configuration Google OAuth
- **"Error during Google user creation"** - Vérifier la connexion à la base de données
- **"Template non trouvé"** - Vérifier que les templates sont créés

### Logs de Débogage
```bash
# Activer les logs détaillés
DEBUG=* npm run start:dev

# Vérifier les logs d'authentification
tail -f logs/auth.log
```

## 📊 Statistiques et Monitoring

### Métriques à Surveiller
- Nombre de connexions Google réussies/échouées
- Temps de réponse des endpoints d'authentification
- Taux de conversion des nouveaux utilisateurs
- Utilisation des tokens et refresh tokens

### Événements Loggés
- `USER_CREATED` - Nouveau compte créé via Google
- `USER_CONNECTED` - Connexion réussie via Google
- `AUTH_ERROR` - Erreurs d'authentification

## 🔮 Évolutions Futures

### Fonctionnalités à Ajouter
1. **Authentification multi-providers** - Facebook, Apple, etc.
2. **Gestion des permissions granulaires** - Rôles et permissions détaillés
3. **Authentification à deux facteurs** - 2FA pour les comptes Google
4. **Synchronisation des profils** - Mise à jour automatique des informations
5. **Gestion des sessions** - Sessions multiples et gestion des appareils

### Améliorations Techniques
1. **Cache Redis** - Mise en cache des tokens et sessions
2. **Rate limiting** - Protection contre les attaques par force brute
3. **Audit trail** - Traçabilité complète des actions d'authentification
4. **Webhooks** - Notifications en temps réel des événements d'auth

## 📚 Documentation Complète

- **Visiteurs** : `backend/src/api/visiteur/GOOGLE_AUTH_README.md`
- **Agents** : `backend/src/api/agent/GOOGLE_AUTH_README.md`
- **Templates** : `backend/src/api/template/TEMPLATE_TYPES.md`

## ✅ Tests et Validation

### Tests à Implémenter
1. **Tests unitaires** - Services d'authentification
2. **Tests d'intégration** - Flux complet d'authentification
3. **Tests de sécurité** - Validation des tokens et permissions
4. **Tests de performance** - Temps de réponse et charge

### Validation
- [ ] Configuration Google OAuth correcte
- [ ] Endpoints accessibles et fonctionnels
- [ ] Création de comptes via Google
- [ ] Génération et validation des tokens JWT
- [ ] Intégration avec les modules existants
- [ ] Sécurité et protection contre les attaques

Cette implémentation fournit une solution complète et sécurisée pour l'authentification Google des visiteurs et agents, en s'appuyant sur l'architecture existante et en respectant les bonnes pratiques de sécurité.
