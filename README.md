# ⚽ API Football - Gestion de Joueurs et Équipes

API REST complète développée avec Node.js, Express et MySQL pour gérer des joueurs de football, des équipes et des utilisateurs avec authentification JWT.

---

## 📋 Table des matières

- [Fonctionnalités](#-fonctionnalités)
- [Technologies utilisées](#-technologies-utilisées)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Démarrage](#-démarrage)
- [Documentation API](#-documentation-api)
- [Structure du projet](#-structure-du-projet)
- [Routes disponibles](#-routes-disponibles)
- [Tests](#-tests)
- [Sécurité](#-sécurité)
- [Auteur](#-auteur)

---

## ✨ Fonctionnalités

### 🔐 Authentification
- Inscription et connexion avec JWT
- Hashage des mots de passe avec bcrypt
- Gestion des rôles (user / admin)
- Protection des routes sensibles

### 👥 Gestion des équipes
- CRUD complet (Create, Read, Update, Delete)
- Recherche par pays
- Relations avec les joueurs

### ⚽ Gestion des joueurs
- CRUD complet
- Recherche par nom, position, nationalité
- Filtrage par équipe
- Gestion des statistiques (taille, poids, valeur marchande)

### 👤 Gestion des utilisateurs
- Profil utilisateur
- Gestion des utilisateurs (admin)
- Modification de profil

### 📚 Documentation
- Documentation interactive Swagger/OpenAPI
- Exemples de requêtes
- Schémas de données

---

## 🛠️ Technologies utilisées

### Backend
- **Node.js** v22.20.0
- **Express.js** v4.18.2 - Framework web
- **MySQL** - Base de données relationnelle
- **Sequelize** v6.35.2 - ORM pour MySQL

### Sécurité
- **bcrypt** v5.1.1 - Hashage des mots de passe
- **jsonwebtoken** v9.0.2 - Authentification JWT
- **cors** v2.8.5 - Gestion des CORS

### Développement
- **nodemon** v3.1.11 - Auto-rechargement du serveur
- **dotenv** v16.3.1 - Gestion des variables d'environnement
- **swagger-ui-express** - Documentation API interactive
- **swagger-jsdoc** - Génération de documentation

---

## 📦 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- [Node.js](https://nodejs.org/) (v14 ou supérieur)
- [MySQL](https://www.mysql.com/) (v5.7 ou supérieur)
- [XAMPP](https://www.apachefriends.org/) (optionnel, pour MySQL)
- [Git](https://git-scm.com/) (optionnel)

---

## 🚀 Installation

### 1. Cloner le projet

```bash
git clone https://github.com/votre-username/api-football.git
cd api-football
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Créer la base de données

Ouvrez MySQL et exécutez :

```sql
CREATE DATABASE football_api;
```

Ou via phpMyAdmin :
1. Allez sur http://localhost/phpmyadmin
2. Cliquez sur "Nouvelle base de données"
3. Nommez-la `football_api`
4. Cliquez sur "Créer"

---

## ⚙️ Configuration

### 1. Créez le fichier `.env.local`

À la racine du projet, créez un fichier `.env.local` :

```env
# Configuration du serveur
PORT=5000

# Configuration de la base de données MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=football_api

# JWT Secret (changez cette valeur en production !)
JWT_SECRET=votre_secret_jwt_super_securise_ici_123456
```

### 2. Variables d'environnement

| Variable | Description | Valeur par défaut |
|----------|-------------|-------------------|
| `PORT` | Port du serveur | `5000` |
| `DB_HOST` | Hôte MySQL | `localhost` |
| `DB_USER` | Utilisateur MySQL | `root` |
| `DB_PASSWORD` | Mot de passe MySQL | `` (vide) |
| `DB_NAME` | Nom de la base de données | `football_api` |
| `JWT_SECRET` | Clé secrète JWT | **À définir** |

⚠️ **Important** : En production, utilisez des valeurs sécurisées et ne partagez jamais votre fichier `.env` !

---

## 🎬 Démarrage

### Mode développement (avec auto-rechargement)

```bash
npm run dev
```

### Mode production

```bash
npm start
```

Le serveur démarre sur **http://localhost:5000**

Vous devriez voir :
```
🚀 Serveur démarré sur http://localhost:5000
📚 Documentation Swagger : http://localhost:5000/api-docs
✅ Connexion à la base de données réussie
✅ Modèles synchronisés
```

---

## 📚 Documentation API

### Swagger UI

La documentation interactive complète est disponible sur :

👉 **http://localhost:5000/api-docs**

Swagger vous permet de :
- ✅ Visualiser toutes les routes
- ✅ Tester l'API directement dans le navigateur
- ✅ Voir les schémas de données
- ✅ Générer des exemples de requêtes

### Authentification dans Swagger

1. Créez un compte via `POST /api/auth/register`
2. Connectez-vous via `POST /api/auth/login`
3. Copiez le token JWT reçu
4. Cliquez sur le bouton **"Authorize" 🔒** en haut de la page
5. Collez votre token (sans "Bearer")
6. Testez les routes protégées !

---

## 📁 Structure du projet

```
api-football/
│
├── config/
│   └── database.js          # Configuration Sequelize
│
├── controllers/
│   ├── authController.js    # Logique d'authentification
│   ├── userController.js    # Logique utilisateurs
│   ├── teamController.js    # Logique équipes
│   └── playerController.js  # Logique joueurs
│
├── middlewares/
│   └── authMiddleware.js    # Middleware JWT + rôles
│
├── models/
│   ├── users.js             # Modèle User
│   ├── team.js              # Modèle Team
│   └── players.js           # Modèle Player
│
├── routes/
│   ├── auth.js              # Routes d'authentification
│   ├── users.js             # Routes utilisateurs
│   ├── team.js              # Routes équipes
│   └── players.js           # Routes joueurs
│
├── .env.local               # Variables d'environnement (à créer)
├── .gitignore               # Fichiers ignorés par Git
├── index.js                 # Point d'entrée de l'application
├── swagger.js               # Configuration Swagger
├── package.json             # Dépendances et scripts
└── README.md                # Ce fichier
```

---

## 🛣️ Routes disponibles

### 🔐 Authentification (`/api/auth`)

| Méthode | Route | Description | Auth |
|---------|-------|-------------|------|
| POST | `/api/auth/register` | Inscription | Non |
| POST | `/api/auth/login` | Connexion | Non |
| POST | `/api/auth/logout` | Déconnexion | Non |

### 👤 Utilisateurs (`/api/users`)

| Méthode | Route | Description | Auth |
|---------|-------|-------------|------|
| GET | `/api/users/profile` | Mon profil | Token |
| PUT | `/api/users/profile` | Modifier mon profil | Token |
| GET | `/api/users` | Liste utilisateurs | Admin |
| GET | `/api/users/:id` | Un utilisateur | Admin |
| PUT | `/api/users/:id` | Modifier utilisateur | Admin |
| DELETE | `/api/users/:id` | Supprimer utilisateur | Admin |

### 👥 Équipes (`/api/teams`)

| Méthode | Route | Description | Auth |
|---------|-------|-------------|------|
| GET | `/api/teams` | Toutes les équipes | Non |
| GET | `/api/teams/:id` | Une équipe | Non |
| GET | `/api/teams/country/:country` | Équipes par pays | Non |
| POST | `/api/teams` | Créer équipe | Admin |
| PUT | `/api/teams/:id` | Modifier équipe | Admin |
| DELETE | `/api/teams/:id` | Supprimer équipe | Admin |

### ⚽ Joueurs (`/api/players`)

| Méthode | Route | Description | Auth |
|---------|-------|-------------|------|
| GET | `/api/players` | Tous les joueurs | Non |
| GET | `/api/players/:id` | Un joueur | Non |
| GET | `/api/players/search?name=xxx` | Rechercher par nom | Non |
| GET | `/api/players/position/:position` | Par position | Non |
| GET | `/api/players/nationality/:nat` | Par nationalité | Non |
| GET | `/api/players/team/:teamId` | Par équipe | Non |
| POST | `/api/players` | Créer joueur | Admin |
| PUT | `/api/players/:id` | Modifier joueur | Admin |
| DELETE | `/api/players/:id` | Supprimer joueur | Admin |

**Total : 24 routes**

---

## 🧪 Tests

### Test manuel avec Thunder Client

1. Installez l'extension "Thunder Client" dans VS Code
2. Importez la collection (si disponible)
3. Testez les routes une par une

### Test avec Swagger

1. Allez sur http://localhost:5000/api-docs
2. Utilisez le bouton "Try it out" sur chaque route
3. Authentifiez-vous avec le bouton "Authorize"

### Exemple de test complet

```bash
# 1. Inscription
POST http://localhost:5000/api/auth/register
{
  "username": "test_user",
  "email": "test@example.com",
  "password": "test123"
}

# 2. Connexion (récupérer le token)
POST http://localhost:5000/api/auth/login
{
  "email": "test@example.com",
  "password": "test123"
}

# 3. Créer une équipe (avec token)
POST http://localhost:5000/api/teams
Authorization: Bearer VOTRE_TOKEN
{
  "name": "Paris Saint-Germain",
  "country": "France",
  "city": "Paris",
  "stadium": "Parc des Princes",
  "founded": 1970,
  "coach": "Luis Enrique",
  "league": "Ligue 1"
}

# 4. Créer un joueur (avec token)
POST http://localhost:5000/api/players
Authorization: Bearer VOTRE_TOKEN
{
  "firstName": "Kylian",
  "lastName": "Mbappé",
  "dateOfBirth": "1998-12-20",
  "nationality": "France",
  "position": "Attaquant",
  "jerseyNumber": 7,
  "height": 1.78,
  "weight": 73,
  "marketValue": 180.00,
  "preferredFoot": "Droit",
  "teamId": 1
}
```

---

## 🔒 Sécurité

### Mesures de sécurité implémentées

✅ **Authentification JWT** - Tokens expirables (24h par défaut)  
✅ **Hashage des mots de passe** - Bcrypt avec salt rounds = 10  
✅ **Validation des données** - Sequelize avec validations  
✅ **Protection des routes** - Middleware d'authentification  
✅ **Gestion des rôles** - Admin / User  
✅ **CORS** - Configuration pour sécuriser les accès  
✅ **Variables d'environnement** - Données sensibles protégées

### Recommandations pour la production

⚠️ **Avant de déployer en production :**

1. Changez le `JWT_SECRET` par une valeur très complexe
2. Utilisez HTTPS (certificat SSL/TLS)
3. Ajoutez un rate limiter (ex: express-rate-limit)
4. Activez Helmet.js pour sécuriser les headers HTTP
5. Utilisez des mots de passe forts pour MySQL
6. Activez les logs de sécurité
7. Mettez à jour régulièrement les dépendances

---

## 📊 Schémas de base de données

### Table Users

| Champ | Type | Description |
|-------|------|-------------|
| id | INT | Clé primaire auto-incrémentée |
| username | VARCHAR(50) | Nom d'utilisateur unique |
| email | VARCHAR(100) | Email unique |
| password | VARCHAR(255) | Mot de passe hashé |
| role | ENUM | 'user' ou 'admin' |
| createdAt | DATETIME | Date de création |
| updatedAt | DATETIME | Date de modification |

### Table Teams

| Champ | Type | Description |
|-------|------|-------------|
| id | INT | Clé primaire auto-incrémentée |
| name | VARCHAR(100) | Nom de l'équipe (unique) |
| country | VARCHAR(50) | Pays |
| city | VARCHAR(50) | Ville |
| stadium | VARCHAR(100) | Stade |
| founded | INT | Année de fondation |
| coach | VARCHAR(100) | Entraîneur |
| league | VARCHAR(100) | Championnat |
| logo | VARCHAR(255) | URL du logo |
| createdAt | DATETIME | Date de création |
| updatedAt | DATETIME | Date de modification |

### Table Players

| Champ | Type | Description |
|-------|------|-------------|
| id | INT | Clé primaire auto-incrémentée |
| firstName | VARCHAR(50) | Prénom |
| lastName | VARCHAR(50) | Nom |
| dateOfBirth | DATE | Date de naissance |
| nationality | VARCHAR(50) | Nationalité |
| position | ENUM | Gardien/Défenseur/Milieu/Attaquant |
| jerseyNumber | INT | Numéro de maillot (1-99) |
| height | DECIMAL(3,2) | Taille en mètres |
| weight | INT | Poids en kg |
| marketValue | DECIMAL(10,2) | Valeur marchande (millions) |
| preferredFoot | ENUM | Gauche/Droit/Les deux |
| photo | VARCHAR(255) | URL de la photo |
| teamId | INT | Clé étrangère vers Teams |
| createdAt | DATETIME | Date de création |
| updatedAt | DATETIME | Date de modification |

### Relations

- **Players** `belongsTo` **Teams** (Un joueur appartient à une équipe)
- **Teams** `hasMany` **Players** (Une équipe a plusieurs joueurs)

---

## 🚨 Résolution des problèmes

### Le serveur ne démarre pas

```bash
# Vérifiez que MySQL est démarré
# Vérifiez que le port 5000 est libre
# Vérifiez votre fichier .env.local

# Erreur "Cannot find module" ?
npm install

# Base de données introuvable ?
# Créez la base : CREATE DATABASE football_api;
```

### Erreur d'authentification

```bash
# Token invalide ? Reconnectez-vous pour obtenir un nouveau token
# Token expiré ? Les tokens JWT durent 24h par défaut
```

### Erreur MySQL

```bash
# Vérifiez que MySQL tourne sur XAMPP
# Vérifiez les credentials dans .env.local
# Vérifiez que la base football_api existe
```

---

## 📝 Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm start` | Démarre le serveur en mode production |
| `npm run dev` | Démarre le serveur en mode développement (avec nodemon) |
| `npm install` | Installe toutes les dépendances |

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Forkez le projet
2. Créez une branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commitez vos changements (`git commit -m 'Ajout d'une fonctionnalité'`)
4. Poussez vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrez une Pull Request

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier `LICENSE` pour plus de détails.

---

## 👨‍💻 Auteur

**NWAHA**

- GitHub: [@votre-username](https://github.com/votre-username)
- Email: votre.email@example.com

---

## 🙏 Remerciements

- [Express.js](https://expressjs.com/)
- [Sequelize](https://sequelize.org/)
- [Swagger](https://swagger.io/)
- [JWT](https://jwt.io/)

---

## 📅 Version

**Version actuelle : 1.0.0**

### Historique des versions

- **v1.0.0** (Décembre 2024)
  - ✨ Version initiale
  - ✅ CRUD complet pour joueurs et équipes
  - ✅ Authentification JWT
  - ✅ Documentation Swagger
  - ✅ Gestion des rôles

---

## 🔮 Roadmap / Améliorations futures

- [ ] Tests unitaires avec Jest
- [ ] Tests d'intégration
- [ ] Upload d'images pour les joueurs et équipes
- [ ] Statistiques avancées des joueurs
- [ ] Matchs et calendriers
- [ ] API de notation des joueurs
- [ ] Websockets pour les notifications en temps réel
- [ ] Export de données (CSV, PDF)
- [ ] Interface web (frontend React/Vue)

---

## 📞 Support

Pour toute question ou problème :

1. Consultez la [documentation Swagger](http://localhost:5000/api-docs)
2. Ouvrez une [issue sur GitHub](https://github.com/votre-username/api-football/issues)
3. Contactez-moi par email

---

**⚽ Développé avec passion pour le football et le code ! ⚽**

---

*Dernière mise à jour : Décembre 2024*