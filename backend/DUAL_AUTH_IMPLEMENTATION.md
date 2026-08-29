# Authentification Double : Par Défaut + Google - ProConnect

Ce document explique comment l'authentification Google coexiste avec l'authentification par défaut (email/mot de passe) dans l'application ProConnect.

## 🎯 Objectif

Permettre aux utilisateurs de choisir entre :
1. **Authentification par défaut** : Email + mot de passe
2. **Authentification Google** : Connexion via Google OAuth
3. **Liaison de comptes** : Lier un compte existant à Google

## 🔄 Flux d'Authentification

### 1. Authentification par Défaut (Existant)
```
Utilisateur → Saisie email + mot de passe
           ↓
Frontend → POST /{type}/auth/login
           ↓
Backend → Validation email/mot de passe
           ↓
Backend → Génération tokens JWT
           ↓
Frontend → Connexion réussie
```

### 2. Authentification Google (Nouveau)
```
Utilisateur → Clic sur "Se connecter avec Google"
           ↓
Frontend → GET /{type}/google-auth/login
           ↓
Google → Page de connexion Google
           ↓
Utilisateur → Saisie des identifiants Google
           ↓
Google → GET /{type}/google-auth/verify
           ↓
Backend → Vérification Google + Création/Recherche utilisateur
           ↓
Backend → Génération tokens JWT
           ↓
Frontend → Connexion réussie
```

### 3. Liaison de Comptes (Nouveau)
```
Utilisateur connecté → Accès aux paramètres
                    ↓
Utilisateur → Clic sur "Lier à Google"
                    ↓
Google → Authentification Google
                    ↓
Backend → Vérification email correspondant
                    ↓
Backend → Liaison du compte
                    ↓
Utilisateur → Compte lié avec succès
```

## 🗄️ Gestion des Comptes

### Types de Comptes
1. **Compte Standard** : Créé avec email/mot de passe
2. **Compte Google** : Créé via Google OAuth
3. **Compte Hybride** : Compte standard lié à Google

### Champs Ajoutés aux Modèles
```typescript
// VisiteurEntity et AgentEntity
@Prop({ default: false })
fromSocial: boolean;        // Indique si le compte vient de Google

@Prop()
googleId: string;           // ID Google de l'utilisateur

@Prop()
picture: string;            // Photo de profil Google

@Prop()
lastConnexion: Date;        // Dernière connexion

@Prop()
refreshToken: string;       // Token de rafraîchissement
```

## 🚀 Endpoints Disponibles

### Authentification par Défaut (Existant)
```
POST /visiteur/auth/login      - Connexion visiteur
POST /visiteur/auth/register   - Inscription visiteur
POST /agent/auth/login         - Connexion agent
POST /agent/auth/register      - Inscription agent
```

### Authentification Google (Nouveau)
```
GET  /visiteur/google-auth/login     - Démarrage Google visiteur
GET  /visiteur/google-auth/verify    - Vérification Google visiteur
POST /visiteur/google-auth/api-login - API Google visiteur
GET  /agent/google-auth/login        - Démarrage Google agent
GET  /agent/google-auth/verify       - Vérification Google agent
POST /agent/google-auth/api-login    - API Google agent
```

### Gestion des Comptes (Nouveau)
```
POST /visiteur/google-auth/link-account   - Lier compte visiteur à Google
POST /visiteur/google-auth/unlink-account - Délier compte visiteur de Google
POST /agent/google-auth/link-account      - Lier compte agent à Google
POST /agent/google-auth/unlink-account    - Délier compte agent de Google
```

## 🔧 Logique de Création/Recherche

### Algorithme `googleFindOrCreate`
```typescript
async googleFindOrCreate(user: IGoogleTokenPayload) {
  // 1. Rechercher par email
  let foundUser = await this.repository.findByEmail(user.email);
  
  if (!foundUser) {
    // 2. Créer un nouveau compte Google
    const userData = {
      email: user.email,
      nom: user.lastName,
      prenoms: user.firstName,
      password: await this.generateRandomPassword(),
      fromSocial: true,
      googleId: user.googleId,
      picture: user.picture,
    };
    foundUser = await this.repository.create(userData);
  } else {
    // 3. Lier le compte existant à Google si pas déjà fait
    if (!foundUser.googleId) {
      foundUser.googleId = user.googleId;
      foundUser.picture = user.picture;
      foundUser.fromSocial = true;
      await this.repository.updateEntity(foundUser._id, foundUser);
    }
  }
  
  return foundUser;
}
```

## 📱 Interface Utilisateur Recommandée

### Page de Connexion
```jsx
function LoginPage() {
  return (
    <div className="login-container">
      {/* Authentification par défaut */}
      <div className="standard-auth">
        <h2>Connexion</h2>
        <form onSubmit={handleStandardLogin}>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Mot de passe" />
          <button type="submit">Se connecter</button>
        </form>
      </div>

      {/* Séparateur */}
      <div className="divider">
        <span>ou</span>
      </div>

      {/* Authentification Google */}
      <div className="google-auth">
        <button onClick={handleGoogleLogin}>
          <GoogleIcon />
          Se connecter avec Google
        </button>
      </div>

      {/* Liens */}
      <div className="links">
        <a href="/register">Créer un compte</a>
        <a href="/forgot-password">Mot de passe oublié ?</a>
      </div>
    </div>
  );
}
```

### Page de Paramètres
```jsx
function SettingsPage() {
  const [user, setUser] = useState(null);
  const [isGoogleLinked, setIsGoogleLinked] = useState(false);

  return (
    <div className="settings-container">
      <h2>Paramètres du compte</h2>
      
      {/* Informations du compte */}
      <div className="account-info">
        <img src={user.picture || '/default-avatar.png'} alt="Avatar" />
        <div>
          <h3>{user.prenoms} {user.nom}</h3>
          <p>{user.email}</p>
        </div>
      </div>

      {/* Liaison Google */}
      <div className="google-linking">
        <h3>Connexion Google</h3>
        {isGoogleLinked ? (
          <div>
            <p>✅ Compte lié à Google</p>
            <button onClick={handleUnlinkGoogle}>
              Délier le compte Google
            </button>
          </div>
        ) : (
          <div>
            <p>❌ Compte non lié à Google</p>
            <button onClick={handleLinkGoogle}>
              Lier à Google
            </button>
          </div>
        )}
      </div>

      {/* Changement de mot de passe */}
      <div className="password-change">
        <h3>Mot de passe</h3>
        <form onSubmit={handlePasswordChange}>
          <input type="password" placeholder="Ancien mot de passe" />
          <input type="password" placeholder="Nouveau mot de passe" />
          <input type="password" placeholder="Confirmer le mot de passe" />
          <button type="submit">Changer le mot de passe</button>
        </form>
      </div>
    </div>
  );
}
```

## 🔒 Sécurité et Bonnes Pratiques

### Validation des Emails
- **Liaison de comptes** : L'email Google doit correspondre à l'email du compte
- **Création de comptes** : Vérification de l'unicité des emails
- **Connexion** : Validation des tokens Google côté serveur

### Gestion des Mots de Passe
- **Comptes Google** : Génération automatique de mots de passe sécurisés
- **Comptes hybrides** : Possibilité de changer le mot de passe
- **Comptes standard** : Validation de la complexité du mot de passe

### Tokens et Sessions
- **Tokens JWT** : Format identique pour tous les types de connexion
- **Refresh tokens** : Gestion uniforme des sessions
- **Expiration** : Politique de sécurité cohérente

## 📊 Statistiques et Monitoring

### Métriques à Surveiller
```typescript
interface AuthMetrics {
  // Connexions par méthode
  standardLogins: number;
  googleLogins: number;
  
  // Créations de comptes
  standardRegistrations: number;
  googleRegistrations: number;
  
  // Liaisons de comptes
  accountLinkings: number;
  accountUnlinkings: number;
  
  // Taux de conversion
  googleConversionRate: number;
  standardConversionRate: number;
}
```

### Événements Loggés
- `USER_CREATED_STANDARD` - Compte créé avec email/mot de passe
- `USER_CREATED_GOOGLE` - Compte créé via Google
- `USER_LINKED_GOOGLE` - Compte lié à Google
- `USER_UNLINKED_GOOGLE` - Compte délié de Google
- `LOGIN_STANDARD` - Connexion par défaut
- `LOGIN_GOOGLE` - Connexion Google

## 🔄 Migration et Compatibilité

### Migration des Comptes Existants
```typescript
// Les comptes existants peuvent être liés à Google
// sans perdre leurs données ou accès
async migrateExistingAccount(userId: string, googleUser: IGoogleTokenPayload) {
  const user = await this.repository.findOne(userId);
  
  if (user && user.email === googleUser.email) {
    user.googleId = googleUser.googleId;
    user.picture = googleUser.picture;
    user.fromSocial = true;
    
    await this.repository.updateEntity(userId, user);
    return { success: true, message: 'Compte migré avec succès' };
  }
  
  throw new Error('Email ne correspond pas');
}
```

### Compatibilité Ascendante
- **Anciens tokens** : Restent valides
- **Anciennes sessions** : Continuent de fonctionner
- **API existante** : Aucun changement requis

## 🐛 Dépannage

### Problèmes Courants

#### "Email déjà utilisé"
- **Cause** : Tentative de création d'un compte Google avec un email existant
- **Solution** : Le système lie automatiquement le compte existant à Google

#### "Compte non trouvé lors de la liaison"
- **Cause** : Tentative de liaison avec un ID utilisateur invalide
- **Solution** : Vérifier l'authentification et les permissions

#### "Email Google ne correspond pas"
- **Cause** : Tentative de liaison avec un email différent
- **Solution** : Utiliser le même email pour le compte et Google

### Logs de Débogage
```bash
# Activer les logs d'authentification
DEBUG=auth:* npm run start:dev

# Vérifier les connexions Google
tail -f logs/google-auth.log

# Vérifier les liaisons de comptes
tail -f logs/account-linking.log
```

## 📚 Exemples d'Utilisation

### Connexion Hybride
```javascript
// L'utilisateur peut choisir sa méthode de connexion
const loginMethods = {
  standard: async (email, password) => {
    const response = await fetch('/visiteur/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return response.json();
  },
  
  google: async () => {
    const popup = window.open('/visiteur/google-auth/login', 'google');
    // Gestion de la popup...
  }
};
```

### Gestion des Comptes
```javascript
// Lier un compte existant à Google
const linkToGoogle = async (userId) => {
  const popup = window.open('/visiteur/google-auth/link-account', 'google');
  
  const handleMessage = (event) => {
    if (event.data.type === 'GOOGLE_LINK_SUCCESS') {
      // Compte lié avec succès
      updateUserSettings();
    }
  };
  
  window.addEventListener('message', handleMessage);
};

// Délier un compte Google
const unlinkFromGoogle = async (userId) => {
  const response = await fetch('/visiteur/google-auth/unlink-account', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ visiteurId: userId })
  });
  
  return response.json();
};
```

Cette implémentation permet une coexistence harmonieuse entre l'authentification par défaut et l'authentification Google, offrant aux utilisateurs la flexibilité de choisir leur méthode préférée tout en maintenant la sécurité et la compatibilité.
