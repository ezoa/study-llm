# Configuration Google Maps API

## Étape 1 : Obtenir une clé API Google Maps

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un nouveau projet ou sélectionnez un projet existant
3. Activez les APIs suivantes :
   - **Maps JavaScript API (Nouvelle version)** - API principale pour les cartes
   - **Places API (Nouvelle version)** - Pour la recherche d'adresses
   - **Geocoding API** - Pour la conversion d'adresses en coordonnées
   - **Maps JavaScript API v3** - Version legacy (si nécessaire)

## Étape 2 : Créer une clé API

1. Dans la console Google Cloud, allez dans "APIs & Services" > "Credentials"
2. Cliquez sur "Create Credentials" > "API Key"
3. Copiez la clé générée

## Étape 3 : Configurer l'environnement

Créez un fichier `.env.local` à la racine du projet avec :

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=votre_cle_api_ici
```

## Étape 4 : Sécuriser la clé API (Recommandé)

1. Dans Google Cloud Console, allez dans "APIs & Services" > "Credentials"
2. Cliquez sur votre clé API
3. Dans "Application restrictions", sélectionnez "HTTP referrers"
4. Ajoutez vos domaines autorisés (ex: `localhost:3000/*`, `votre-domaine.com/*`)

## Étape 5 : Configuration des APIs (Important)

### APIs à Activer dans Google Cloud Console :

1. **Maps JavaScript API (Nouvelle version)**
   - Allez dans "APIs & Services" > "Library"
   - Recherchez "Maps JavaScript API"
   - Cliquez sur "Enable"

2. **Places API (Nouvelle version)**
   - Recherchez "Places API"
   - Cliquez sur "Enable"

3. **Geocoding API**
   - Recherchez "Geocoding API"
   - Cliquez sur "Enable"

### Note sur les Versions :
- Le composant utilise maintenant l'API **beta** (`&v=beta`) pour les nouvelles fonctionnalités
- Si vous rencontrez des erreurs, vous pouvez temporairement revenir à la version stable en retirant `&v=beta` de l'URL

## Fonctionnalités du composant LocationSelector

- ✅ Recherche d'adresses en temps réel
- ✅ Suggestions automatiques avec dropdown
- ✅ Carte interactive Google Maps
- ✅ Marqueur sur la carte avec info window
- ✅ Extraction des composants d'adresse (ville, pays, etc.)
- ✅ Limitation géographique à la France
- ✅ Interface utilisateur moderne et responsive

## Utilisation

Le composant `LocationSelector` est maintenant intégré dans le formulaire de création de propriété et remplace le bouton simple par une interface complète de sélection d'adresse.
