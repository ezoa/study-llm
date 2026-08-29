# Authentification Google pour les Agents

Ce document explique comment utiliser l'authentification Google pour les agents dans l'application ProConnect.

## 🚀 Endpoints Disponibles

### 1. Démarrage de la Connexion Google
```
GET /agent/google-auth/login
```
- **Description** : Démarre le flux d'authentification Google
- **Comportement** : Redirige automatiquement vers la page de connexion Google
- **Utilisation** : Appelé depuis le frontend pour initier la connexion

### 2. Vérification et Traitement
```
GET /agent/google-auth/verify
```
- **Description** : Traite la réponse de Google et génère les tokens
- **Comportement** : Retourne une page HTML avec les tokens ou une erreur
- **Utilisation** : Appelé automatiquement par Google après authentification

### 3. Connexion API
```
POST /agent/google-auth/api-login
```
- **Description** : Connexion Google pour les applications API
- **Comportement** : Retourne directement les tokens JWT
- **Utilisation** : Pour les applications mobiles ou API

## 🔧 Configuration Requise

### Variables d'Environnement
```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/agent/google-auth/verify
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=24h
JWT_REFRESH_SECRET=your_jwt_refresh_secret
JWT_REFRESH_EXPIRES_IN=7d
```

### Configuration Google OAuth
1. Créer un projet dans Google Cloud Console
2. Activer l'API Google+ 
3. Créer des identifiants OAuth 2.0
4. Configurer les URIs de redirection autorisés

## 📱 Utilisation Frontend

### Connexion Web (Popup)
```javascript
const openGoogleLogin = () => {
  const googleLoginUrl = `${process.env.NEXT_PUBLIC_API_URL}/agent/google-auth/login`;
  
  const popup = window.open(
    googleLoginUrl,
    'googleLogin',
    'width=500,height=600,scrollbars=yes,resizable=yes'
  );

  // Écouter les messages de la popup
  const handleMessage = (event) => {
    if (event.data && event.data.type === 'GOOGLE_LOGIN_SUCCESS') {
      // Sauvegarder les tokens
      localStorage.setItem('access_token', event.data.tokens.accessToken);
      localStorage.setItem('refresh_token', event.data.tokens.refreshToken);
      
      // Fermer la popup
      popup.close();
      
      // Rediriger l'agent
      window.location.href = '/agent/dashboard';
    }
  };

  window.addEventListener('message', handleMessage);
};
```

### Connexion API
```javascript
const googleApiLogin = async (googleToken) => {
  try {
    const response = await fetch('/agent/google-auth/api-login', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${googleToken}`,
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      const tokens = await response.json();
      
      // Sauvegarder les tokens
      localStorage.setItem('access_token', tokens.accessToken);
      localStorage.setItem('refresh_token', tokens.refreshToken);
      
      return tokens;
    }
  } catch (error) {
    console.error('Erreur lors de la connexion Google:', error);
  }
};
```

## 🔄 Flux d'Authentification

### 1. Connexion Web
```
Agent → Clic sur "Se connecter avec Google"
      ↓
Frontend → GET /agent/google-auth/login
      ↓
Google → Page de connexion Google
      ↓
Agent → Saisie des identifiants Google
      ↓
Google → GET /agent/google-auth/verify (avec code)
      ↓
Backend → Vérification du code Google
      ↓
Backend → Création/Recherche de l'agent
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
Application → POST /agent/google-auth/api-login
              ↓
Backend → Vérification du token Google
              ↓
Backend → Création/Recherche de l'agent
              ↓
Backend → Génération des tokens JWT
              ↓
Application → Tokens JWT reçus
```

## 🗄️ Structure des Données

### Agent Créé via Google
```json
{
  "_id": "ObjectId",
  "prenom": "John",
  "nom": "Doe",
  "email": "john.doe@gmail.com",
  "phone": "john.doe@gmail.com",
  "password": "hashed_random_password",
  "enable": true,
  "is_admin": false,
  "fromSocial": true,
  "googleId": "google_user_id",
  "picture": "https://lh3.googleusercontent.com/...",
  "lastConnexion": "2024-01-15T10:30:00Z",
  "refreshToken": "jwt_refresh_token",
  "agency": null,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Tokens JWT Générés
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "ttl": "24h",
  "ttlRefresh": "7d"
}
```

### Payload du Token JWT
```json
{
  "sub": "agent_id",
  "email": "john.doe@gmail.com",
  "nom": "Doe",
  "prenom": "John",
  "userType": "AGENT",
  "is_admin": false,
  "iat": 1705312200,
  "exp": 1705398600
}
```

## 🔒 Sécurité

### Mesures de Sécurité Implémentées
1. **Validation des tokens Google** : Vérification de l'authenticité des tokens Google
2. **Génération de mots de passe sécurisés** : Mots de passe aléatoires pour les comptes Google
3. **Tokens JWT sécurisés** : Utilisation de secrets forts et expiration
4. **Validation des origines** : Vérification des domaines autorisés
5. **Événements de sécurité** : Logging des connexions et créations de comptes
6. **Gestion des permissions** : Distinction entre agents normaux et administrateurs

### Bonnes Pratiques
- Toujours utiliser HTTPS en production
- Valider les tokens côté serveur
- Implémenter la révocation de tokens
- Surveiller les tentatives de connexion suspectes
- Maintenir les dépendances à jour
- Vérifier les permissions d'agent avant les opérations sensibles

## 🐛 Dépannage

### Erreurs Communes

#### "Invalid Google Infos"
- **Cause** : Données Google invalides ou manquantes
- **Solution** : Vérifier la configuration Google OAuth

#### "Error during Google agent creation"
- **Cause** : Erreur lors de la création de l'agent
- **Solution** : Vérifier la connexion à la base de données

#### "Template non trouvé"
- **Cause** : Templates HTML manquants
- **Solution** : Vérifier que les templates sont créés

### Logs de Débogage
```bash
# Activer les logs détaillés
DEBUG=* npm run start:dev

# Vérifier les logs d'authentification
tail -f logs/auth.log
```

## 📚 Exemples Complets

### Exemple React/Next.js
```jsx
import { useState } from 'react';

export default function AgentGoogleLoginButton() {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = () => {
    setIsLoading(true);
    
    const googleLoginUrl = `${process.env.NEXT_PUBLIC_API_URL}/agent/google-auth/login`;
    
    const popup = window.open(
      googleLoginUrl,
      'googleLogin',
      'width=500,height=600,scrollbars=yes,resizable=yes'
    );

    const handleMessage = (event) => {
      if (event.origin !== process.env.NEXT_PUBLIC_API_URL) {
        return;
      }

      if (event.data && event.data.type === 'GOOGLE_LOGIN_SUCCESS') {
        // Sauvegarder les tokens
        localStorage.setItem('access_token', event.data.tokens.accessToken);
        localStorage.setItem('refresh_token', event.data.tokens.refreshToken);
        
        // Fermer la popup
        popup.close();
        
        // Rediriger
        window.location.href = '/agent/dashboard';
        setIsLoading(false);
      } else if (event.data && event.data.type === 'GOOGLE_LOGIN_ERROR') {
        console.error('Erreur de connexion Google:', event.data.message);
        popup.close();
        setIsLoading(false);
      }
    };

    window.addEventListener('message', handleMessage);
  };

  return (
    <button 
      onClick={handleGoogleLogin}
      disabled={isLoading}
      className="google-login-btn"
    >
      {isLoading ? 'Connexion...' : 'Se connecter avec Google'}
    </button>
  );
}
```

### Exemple Mobile (React Native)
```javascript
import { GoogleSignin } from '@react-native-google-signin/google-signin';

const agentGoogleLogin = async () => {
  try {
    // Configurer Google Sign-In
    GoogleSignin.configure({
      webClientId: 'YOUR_WEB_CLIENT_ID',
    });

    // Se connecter avec Google
    await GoogleSignin.hasPlayServices();
    const userInfo = await GoogleSignin.signIn();
    
    // Envoyer le token au backend
    const response = await fetch('/agent/google-auth/api-login', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${userInfo.idToken}`,
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      const tokens = await response.json();
      
      // Sauvegarder les tokens
      await AsyncStorage.setItem('access_token', tokens.accessToken);
      await AsyncStorage.setItem('refresh_token', tokens.refreshToken);
      
      // Navigation vers le dashboard agent
      navigation.navigate('AgentDashboard');
    }
  } catch (error) {
    console.error('Erreur de connexion Google:', error);
  }
};
```

## 🔄 Intégration avec d'Autres Modules

### Utilisation avec le Module Booking
```javascript
// Après connexion Google réussie - Gestion des réservations
const getAgentBookings = async () => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch('/booking/agent', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return response.json();
};

// Confirmer une réservation
const confirmBooking = async (bookingId) => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch(`/booking/${bookingId}/confirm`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return response.json();
};
```

### Utilisation avec le Module Publication
```javascript
// Créer une nouvelle publication
const createPublication = async (publicationData) => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch('/publication', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(publicationData)
  });
  
  return response.json();
};

// Gérer les publications de l'agent
const getAgentPublications = async () => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch('/publication/agent', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return response.json();
};
```

### Utilisation avec le Module Template
```javascript
// Envoyer un email de confirmation de réservation
const sendBookingConfirmationEmail = async (bookingId, templateData) => {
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

## 🏢 Gestion des Agences

### Association à une Agence
```javascript
// Rejoindre une agence
const joinAgency = async (agencyId) => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch('/agent/join-agency', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ agencyId })
  });
  
  return response.json();
};

// Obtenir les informations de l'agence
const getAgencyInfo = async () => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch('/agent/agency', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return response.json();
};
```

## 📊 Statistiques et Rapports

### Statistiques de l'Agent
```javascript
// Obtenir les statistiques de l'agent
const getAgentStats = async () => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch('/agent/stats', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return response.json();
};

// Obtenir les rapports de performance
const getPerformanceReports = async (period) => {
  const token = localStorage.getItem('access_token');
  
  const response = await fetch(`/agent/reports/performance?period=${period}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  return response.json();
};
```

## 🔐 Gestion des Permissions

### Vérification des Permissions
```javascript
// Vérifier si l'agent est administrateur
const checkAdminPermissions = () => {
  const token = localStorage.getItem('access_token');
  
  if (token) {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.is_admin === true;
  }
  
  return false;
};

// Vérifier les permissions pour une action spécifique
const checkPermission = (action) => {
  const token = localStorage.getItem('access_token');
  
  if (token) {
    const payload = JSON.parse(atob(token.split('.')[1]));
    
    // Logique de vérification des permissions
    switch (action) {
      case 'manage_bookings':
        return payload.userType === 'AGENT';
      case 'manage_publications':
        return payload.userType === 'AGENT';
      case 'admin_panel':
        return payload.is_admin === true;
      default:
        return false;
    }
  }
  
  return false;
};
```

Cette implémentation permet aux agents de se connecter facilement avec leur compte Google tout en maintenant la sécurité et en offrant une gestion complète des permissions et des fonctionnalités spécifiques aux agents.
