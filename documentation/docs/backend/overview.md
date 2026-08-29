# Baracah Backend

<p align='center'>
  <img src='https://camo.githubusercontent.com/4b0000b8e7a6449a924fe0212093b9f3936ef80cc8fdfbb770baad58f58b8c2c/68747470733a2f2f6e6573746a732e636f6d2f696d672f6c6f676f2d736d616c6c2e737667' alt='Baracah' width='200'/>
</p>
<p align='center'>
Nest JS Framework
</p>

## Description

Application servant de backend au projet baracah
Construis avec Nest Js + Typescript
Expose via APIs les données stockés dans une base de donnée MongoDB 
Fonctionnant sur un serveur node Js

## Prérequis

Avant de commencer, assurez-vous d'avoir les éléments suivants installés sur votre machine :

- Node.js (version 16 ou supérieure)
- Nest CLI (installé globalement)
- MongoDB (ou une instance MongoDB accessible)
- Pnpm 

---

## Installation 

Suivez ces étapes pour installer et configurer le projet localement.

1. <b> Cloner le depôt <b>
2. <b> Installer Pnpm <b>
    
    ``` npm install -g pnpm@latest-10 ```

3. <b> Installer les dépendances <b>
    
    ``` pnpm install ```

4. <b> Lancer le serveur de développement <b>
    
    ``` pnpm run start:dev ```

le serveur sera demarré et accessible à l'adresse : http://localhost:8080.


## Structure du Projet 

```
backend/
├── src/
│   ├── api/              # Modules de base (ex: users, propriétés, etc.)
│       ├── module_X/           
│       ├── module_Y/           
│           ├── controller    # Gestion des routes (ex: /users)
│           ├── dto       # Models de données retournés au client
│           ├── mapper    # Transform le modele logique en modele applicatif
│           ├── model     # Model logique, schema de la base de donnée
│           ├── repository    # Fonction de communication avec la BD
│           ├── service   # logique de l'application 
|   ├── common/           # Code partagé et configurations
│       ├── database/     # Configuration de la base de donnée
│       ├── env/          # Configuration des environnements
│       ├── guards/       # Configuration des sessions
│       ├── helper/       # Fonctions utils
│       ├── mailer/       # Service d'envoi de mail
│       ├── objects/      # Objets de données
│       ├── storage/      # Service de stockage de fichiers
│   ├── app.module.ts     # Module principal
│   ├── main.ts           # Point d'entrée de l'application
├── test/                 # Tests unitaires et e2e
├── .eslintrc.js          # Configuration ESLint
├── .prettierrc           # Configuration Prettier
├── nest-cli.json         # Configuration Nest CLI
├── package.json          # Dépendances et scripts
└── README.md             # Ce fichier
```



## Documentation de l'API
 
vous pouvez accéder à la documentation Swagger via a l'adresse suivante :

http://localhost:8080/docs