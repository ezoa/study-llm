# Système OTP par Email - ProConnect

Ce document explique l'implémentation du système d'authentification à deux facteurs (2FA) utilisant des codes OTP (One-Time Password) envoyés par email.

## 🎯 Objectif

Après la connexion par email/mot de passe, un code OTP de 6 chiffres est envoyé par email à l'utilisateur. Ce code doit être vérifié pour obtenir les tokens JWT d'accès.

## 🔄 Flux d'Authentification

### 1. Connexion Initiale
```
Utilisateur → Saisie email + mot de passe
           ↓
Frontend → POST /{type}/auth/login
           ↓
Backend → Validation email/mot de passe
           ↓
Backend → Génération OTP + Envoi email
           ↓
Frontend → Affichage page de saisie OTP
```

### 2. Vérification OTP
```
Utilisateur → Saisie code OTP de 6 chiffres
           ↓
Frontend → POST /{type}/auth/verify-otp
           ↓
Backend → Validation OTP
           ↓
Backend → Génération tokens JWT
           ↓
Frontend → Connexion réussie + Redirection
```

### 3. Renvoi OTP
```
Utilisateur → Clic sur "Renvoyer le code"
           ↓
Frontend → POST /{type}/auth/resend-otp
           ↓
Backend → Génération nouveau OTP + Envoi email
           ↓
Frontend → Nouveau code reçu
```

## 🗄️ Services Implémentés

### 1. OtpService (`backend/src/common/service/otp.service.ts`)
Service de gestion des OTP avec les fonctionnalités suivantes :

- **Génération d'OTP** : Code de 6 chiffres aléatoire
- **Stockage temporaire** : Map en mémoire avec expiration
- **Validation d'OTP** : Vérification du code et gestion des tentatives
- **Gestion des tentatives** : Maximum 3 tentatives par OTP
- **Expiration automatique** : OTP expire après 10 minutes
- **Nettoyage automatique** : Suppression des OTP expirés

```typescript
interface OtpData {
  email: string;
  otp: string;
  expiresAt: Date;
  attempts: number;
  maxAttempts: number;
}
```

### 2. EmailService (`backend/src/common/service/email.service.ts`)
Service d'envoi d'emails avec les fonctionnalités suivantes :

- **Templates HTML** : Emails stylisés avec le branding ProConnect
- **Templates texte** : Version texte pour compatibilité
- **Gestion d'erreurs** : Logging et gestion des échecs d'envoi
- **Extensibilité** : Prêt pour intégration SendGrid, Mailgun, AWS SES

## 📧 Template Email OTP

### Version HTML
```html
<!DOCTYPE html>
<html>
<head>
  <title>Code de vérification ProConnect</title>
  <style>
    .otp-code {
      background-color: #ecf0f1;
      padding: 20px;
      text-align: center;
      border-radius: 8px;
      font-size: 32px;
      font-weight: bold;
      letter-spacing: 8px;
      color: #2c3e50;
      font-family: monospace;
    }
  </style>
</head>
<body>
  <div class="container">
    <h2>Bonjour {userName},</h2>
    <p>Voici votre code de vérification :</p>
    <div class="otp-code">{otp}</div>
    <div class="warning">
      ⚠️ Important :
      <ul>
        <li>Ce code expire dans 10 minutes</li>
        <li>Ne partagez jamais ce code</li>
      </ul>
    </div>
  </div>
</body>
</html>
```

### Version Texte
```
Code de vérification ProConnect

Bonjour {userName},

Voici votre code de vérification : {otp}

⚠️ Important :
- Ce code expire dans 10 minutes
- Ne partagez jamais ce code

Cordialement,
L'équipe ProConnect
```

## 🚀 Endpoints API

### Visiteurs

#### 1. Connexion (envoie OTP)
```http
POST /visiteur/auth/login
Content-Type: application/json

{
  "email": "visiteur@example.com",
  "password": "motdepasse123"
}
```

**Réponse :**
```json
{
  "message": "Code de vérification envoyé par email",
  "email": "visiteur@example.com"
}
```

#### 2. Vérification OTP
```http
POST /visiteur/auth/verify-otp
Content-Type: application/json

{
  "email": "visiteur@example.com",
  "otp": "123456"
}
```

**Réponse :**
```json
{
  "token": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "ttl": 86400,
    "ttlRefresh": 604800
  },
  "visiteur": {
    "id": "507f1f77bcf86cd799439011",
    "email": "visiteur@example.com",
    "prenoms": "John",
    "nom": "Doe",
    "phone": "+1234567890"
  }
}
```

#### 3. Renvoi OTP
```http
POST /visiteur/auth/resend-otp
Content-Type: application/json

{
  "email": "visiteur@example.com"
}
```

**Réponse :**
```json
{
  "message": "Nouveau code de vérification envoyé par email",
  "email": "visiteur@example.com"
}
```

### Agents

#### 1. Connexion (envoie OTP)
```http
POST /agent/auth/login
Content-Type: application/json

{
  "email": "agent@example.com",
  "password": "motdepasse123"
}
```

#### 2. Vérification OTP
```http
POST /agent/auth/verify-otp
Content-Type: application/json

{
  "email": "agent@example.com",
  "otp": "123456"
}
```

#### 3. Renvoi OTP
```http
POST /agent/auth/resend-otp
Content-Type: application/json

{
  "email": "agent@example.com"
}
```

## 🔒 Sécurité

### Gestion des Tentatives
- **Maximum 3 tentatives** par OTP
- **Blocage automatique** après échec des tentatives
- **Nouvel OTP requis** après blocage

### Expiration
- **OTP expire après 10 minutes**
- **Nettoyage automatique** des OTP expirés
- **Validation côté serveur** uniquement

### Validation
- **Format OTP** : Exactement 6 chiffres
- **Email requis** : Correspondance avec l'utilisateur
- **Validation JWT** : Tokens sécurisés après vérification

## 📱 Interface Utilisateur Recommandée

### Page de Connexion
```jsx
function LoginPage() {
  const [step, setStep] = useState('login'); // 'login' | 'otp'
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');

  const handleLogin = async (email, password) => {
    const response = await fetch('/visiteur/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    if (response.ok) {
      setEmail(email);
      setStep('otp');
    }
  };

  const handleVerifyOtp = async (otp) => {
    const response = await fetch('/visiteur/auth/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp })
    });
    
    if (response.ok) {
      const { token } = await response.json();
      // Stocker le token et rediriger
      localStorage.setItem('accessToken', token.accessToken);
      router.push('/dashboard');
    }
  };

  const handleResendOtp = async () => {
    await fetch('/visiteur/auth/resend-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
  };

  return (
    <div>
      {step === 'login' ? (
        <LoginForm onSubmit={handleLogin} />
      ) : (
        <OtpForm 
          email={email}
          onSubmit={handleVerifyOtp}
          onResend={handleResendOtp}
        />
      )}
    </div>
  );
}
```

### Composant OTP
```jsx
function OtpForm({ email, onSubmit, onResend }) {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(otp);
    setLoading(false);
  };

  const handleResend = async () => {
    setCountdown(60);
    await onResend();
    // Démarrer le compte à rebours
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Vérification en deux étapes</h2>
      <p>Nous avons envoyé un code à {email}</p>
      
      <input
        type="text"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="Code à 6 chiffres"
        maxLength={6}
        pattern="[0-9]{6}"
        required
      />
      
      <button type="submit" disabled={loading}>
        {loading ? 'Vérification...' : 'Vérifier'}
      </button>
      
      <button 
        type="button" 
        onClick={handleResend}
        disabled={countdown > 0}
      >
        {countdown > 0 
          ? `Renvoyer dans ${countdown}s` 
          : 'Renvoyer le code'
        }
      </button>
    </form>
  );
}
```

## 🔧 Configuration

### Variables d'Environnement
```env
# Service d'email (à configurer selon votre choix)
SENDGRID_API_KEY=your_sendgrid_api_key
MAILGUN_API_KEY=your_mailgun_api_key
AWS_SES_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key

# Email d'expédition
FROM_EMAIL=noreply@proconnect.com
FROM_NAME=ProConnect

# Configuration OTP
OTP_EXPIRY_MINUTES=10
OTP_MAX_ATTEMPTS=3
```

### Intégration Email Service
Le service `EmailService` est prêt pour intégration avec :

1. **SendGrid**
2. **Mailgun**
3. **AWS SES**
4. **Nodemailer**
5. **Autres services SMTP**

Décommentez et configurez le service de votre choix dans `email.service.ts`.

## 📊 Monitoring et Logs

### Métriques à Surveiller
```typescript
interface OtpMetrics {
  // Génération d'OTP
  otpGenerated: number;
  otpExpired: number;
  
  // Validation d'OTP
  otpValidated: number;
  otpInvalid: number;
  otpMaxAttemptsReached: number;
  
  // Envoi d'emails
  emailsSent: number;
  emailsFailed: number;
  
  // Performance
  averageResponseTime: number;
  errorRate: number;
}
```

### Logs Importants
```bash
# Génération d'OTP
[OtpService] Génération d'OTP pour l'email: user@example.com
[OtpService] OTP généré: 123456 pour user@example.com, expire à 2024-01-01T10:10:00.000Z

# Envoi d'email
[EmailService] Envoi d'email OTP à: user@example.com
[EmailService] Email OTP envoyé avec succès à: user@example.com

# Validation d'OTP
[OtpService] Validation d'OTP pour l'email: user@example.com
[OtpService] OTP validé avec succès pour l'email: user@example.com

# Erreurs
[OtpService] OTP expiré pour l'email: user@example.com
[OtpService] Nombre maximum de tentatives atteint pour l'email: user@example.com
[EmailService] Erreur lors de l'envoi de l'email OTP à user@example.com
```

## 🐛 Dépannage

### Problèmes Courants

#### "OTP expiré"
- **Cause** : L'utilisateur a pris plus de 10 minutes pour saisir le code
- **Solution** : Utiliser le bouton "Renvoyer le code"

#### "Nombre maximum de tentatives atteint"
- **Cause** : L'utilisateur a fait 3 tentatives incorrectes
- **Solution** : Un nouveau OTP sera généré automatiquement

#### "Email non reçu"
- **Cause** : Problème avec le service d'email ou email incorrect
- **Solution** : Vérifier la configuration email et les logs

#### "OTP incorrect"
- **Cause** : Saisie erronée du code
- **Solution** : Vérifier la saisie et réessayer

### Tests de Débogage
```bash
# Vérifier les OTP actifs
curl -X GET http://localhost:3000/debug/otp/stats

# Forcer l'envoi d'un email de test
curl -X POST http://localhost:3000/debug/email/test \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com"}'

# Vérifier les logs en temps réel
tail -f logs/otp.log
tail -f logs/email.log
```

## 🔄 Migration et Compatibilité

### Migration des Comptes Existants
- **Aucune migration requise** : Le système fonctionne avec les comptes existants
- **Authentification progressive** : Les utilisateurs passent automatiquement par l'OTP
- **Compatibilité ascendante** : Les anciens tokens restent valides

### Tests de Compatibilité
```bash
# Test avec un compte existant
curl -X POST http://localhost:3000/visiteur/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "existing@example.com", "password": "password123"}'

# Vérifier que l'OTP est envoyé
# Puis vérifier l'OTP
curl -X POST http://localhost:3000/visiteur/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"email": "existing@example.com", "otp": "123456"}'
```

Cette implémentation fournit un système d'authentification à deux facteurs sécurisé et convivial, améliorant significativement la sécurité de l'application ProConnect.
