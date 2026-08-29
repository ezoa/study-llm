
<h1>
Baracah
</h1>

<p align='center'>
  <img src='https://front-dev.baracah.com/images/icon/property-buy.svg' alt='Baracah' width='200'/>
</p>
<p align='center'>
une plateforme pour réserver des hébergements et acheter des propriétés à  <b>Abidjan</b><br>
</p>


<p align='center'>
<a href="https://front-dev.baracah.com/">Visiter la plateforme</a>
</p>


## Fonctionnalités 

- Recherche et Réservation d'Hébergements : Trouvez et réservez des logements uniques pour des séjours courts ou longs.

- Achat de Terrains : Parcourez et achetez des terrains disponibles à la vente, avec des filtres par localisation, taille, prix, etc.

- Listings Détaillés : Des descriptions complètes, photos pour chaque hébergement ou terrain.

- Paiement Sécurisé : Transactions en ligne sécurisées pour les réservations et les achats.

- Interface Propriétaire : Outils pour les propriétaires pour gérer leurs annonces (hébergements ou terrains).

- Filtres Avancés : Recherchez par prix, localisation, superficie, type de propriété, etc.

- Gestion de Profil : Créez et gérez votre compte pour suivre vos réservations, achats et favoris.



## Installation 

Retrouvez les instructions pour demarrer executer le projet ou contribuer au projet [ici](/documentation/docs/index.md)


## Architecture de l'Application

### Backend & Frontend
- **Node.js** :  
  Le backend est construit avec Node.js pour sa performance, sa scalabilité et son écosystème riche en bibliothèques. Il gère la logique métier, les API RESTful/GraphQL, et l'intégration avec la base de données.

### Base de Données
- **MongoDB** :  
  Une base de données NoSQL est utilisée pour stocker les données structurées et non structurées (comme les informations des utilisateurs, les annonces d'hébergements, les terrains, etc.). MongoDB est choisi pour sa flexibilité, sa scalabilité horizontale et son support JSON natif.

### Conteneurisation
- **Docker** :  
  L'application est conteneurisée avec Docker pour assurer une isolation des services, une portabilité entre environnements (dev, test, production) et une gestion simplifiée des dépendances. Chaque service (backend, base de données, etc.) fonctionne dans un conteneur séparé.

### Reverse Proxy
- **Traefik** :  
  Traefik est utilisé comme reverse proxy et load balancer. Il gère le routage des requêtes vers les services appropriés, assure la terminaison SSL/TLS, et fournit des fonctionnalités de monitoring et de gestion du trafic en temps réel.

### Schéma d'Architecture


![](/documentation/mermaid-diagram-2025-02-20-141604.png)




- comptage de vue de propriete, en fonction de L'IP de celui qui clique 
- Ajouter un cache avec redis
- recherche avec la city, chercher dans le display name, ou adresse name ou region name 
- flow de residence meublé

