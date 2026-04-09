# SPLTCHR 🎬

[![Java](https://img.shields.io/badge/Java-17-ED8B00?style=flat-square&logo=java)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.3-6DB33F?style=flat-square&logo=spring-boot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Licence MIT](https://img.shields.io/badge/Licence-MIT-green?style=flat-square)](LICENSE)
[![BUT Informatique](https://img.shields.io/badge/BUT%20Informatique-3e%20ann%C3%A9e-blue?style=flat-square)](https://www.iut-lens.univ-lille.fr/)

---

## 📋 Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Caractéristiques principales](#caractéristiques-principales)
- [Stack technologique](#stack-technologique)
- [Installation & Configuration](#installation--configuration)
- [Utilisation](#utilisation)
- [Architecture du projet](#architecture-du-projet)
- [Compétences validées](#compétences-validées)
- [Auteurs](#auteurs)

---

## 🎯 Vue d'ensemble

**SPLTCHR** est une plateforme web d'upload et de gestion de fichiers multimédias (vidéos et sons) destinée à un service tiers. Le projet a été développé dans le cadre de la **StartupWeek 2026** lors de la finalisation de la troisième année du BUT Informatique de l'Université de Lille.

### Problématique résolue

- ✅ **Upload sécurisé de vidéos et d'audio** : Gestion complète du versioning et de la validation
- ✅ **Intégration AWS S3** : Stockage scalable et fiable des fichiers
- ✅ **Watermarking automatique** : Ajout transparent de marqueurs lors de la publication
- ✅ **Gestion des utilisateurs** : Authentification et autorisation multi-niveaux
- ✅ **Interface ergonomique** : Application responsive avec support multi-langue (i18n)

---

## ✨ Caractéristiques principales

### Backend
- 🔐 **Authentification & Autorisation** : Intégration Spring Security avec gestion des rôles
- 📤 **Gestion d'uploads** : Support des fichiers volumineux avec validations
- ☁️ **Intégration AWS S3** : API REST complète pour la gestion du stockage cloud
- 🎨 **Watermarking automatique** : Traitement d'image/vidéo en arrière-plan
- 📊 **Suivi des utilisateurs** : JPA/Hibernate pour la persistance des données

### Frontend
- 🎨 **Interface moderne** : Design responsive avec Tailwind CSS
- 🌐 **Multilingue** : Support i18n pour l'accessibilité internationale
- 🎬 **Lecteur vidéo intégré** : Video.js pour une lecture optimisée
- 📱 **Responsive & Progressive** : Optimisé pour mobile et desktop
- ⚡ **Performance** : Build optimisé avec Vite

---

## 🛠️ Stack technologique

### Backend
| Composant | Version | Description |
|-----------|---------|-------------|
| Java | 17 | Runtime et langage principal |
| Spring Boot | 4.0.3 | Framework web et IoC |
| Spring Security | 7.0.3 | Authentification et autorisation |
| Spring Data JPA | - | Couche de persistance ORM |
| MySQL | - | Base de données relationnelle |
| AWS SDK | - | Intégration S3 |

### Frontend
| Composant | Version | Description |
|-----------|---------|-------------|
| React | 19.2.0 | Framework UI |
| TypeScript | 5.9.3 | Typage statique |
| Vite | 7.3.1 | Bundler ultra-rapide |
| Tailwind CSS | 3.4.19 | Framework CSS utilitaire |
| Video.js | 8.23.7 | Lecteur vidéo |
| React Router | 7.13.0 | Routage client-side |
| i18next | 25.8.18 | Internationalisation |

### Infrastructure
| Outil | Description |
|------|-------------|
| Docker | Conteneurisation multi-service |
| Docker Compose | Orchestration locale et production |
| Nginx | Reverse proxy et serveur statique |

---

## 💻 Installation & Configuration

### Prérequis

- **Java 17+** : [Télécharger](https://www.oracle.com/java/technologies/downloads/#java17)
- **Node.js 18+** : [Télécharger](https://nodejs.org/)
- **Docker & Docker Compose** : [Installer](https://www.docker.com/products/docker-desktop)
- **MySQL 8.0+** : Inclus dans Docker Compose
- **Git** : [Installer](https://git-scm.com/)

### Installation locale

#### 1️⃣ Cloner le repository

```bash
git clone <URL-du-repository>
cd spltchr
```

#### 2️⃣ Configuration du Backend

```bash
cd server

# Configurer les variables d'environnement (cf. application.properties)
# - AWS S3 credentials
# - Database connection
# - Port serveur

# Compiler et démarrer avec Maven
mvn clean install
mvn spring-boot:run
```

Le serveur démarre sur `http://localhost:8080`

#### 3️⃣ Configuration du Frontend

```bash
cd ../front-js

# Installer les dépendances
npm install

# Variables d'environnement
# Configurer le fichier .env si nécessaire

# Démarrer le serveur de développement
npm run start
```

L'application démarre sur `http://localhost:8000`

### Installation avec Docker Compose

Une configuration de déploiement complète est fournie :

```bash
# Environnement de développement
docker-compose -f deploiement/docker-compose.dev.yml up -d

# Environnement de production
docker-compose -f deploiement/docker-compose.yml up -d
```

Accédez à l'application sur `http://localhost`

---

## 🚀 Utilisation

### Scénario d'utilisation principal

1. **Authentification utilisateur**
   - Accédez à la page de login
   - Créez un compte ou connectez-vous

2. **Upload de fichiers**
   - Naviguez vers la section "Upload"
   - Sélectionnez vos fichiers vidéo/audio
   - Le système applique automatiquement le watermark

3. **Gestion du contenu**
   - Consulter l'historique d'uploads
   - Accéder aux fichiers via S3
   - Gérer les paramètres de publication

### API REST (Exemples)

**Authentification**
```bash
POST /api/auth/login
{
  "username": "user@example.com",
  "password": "securepassword"
}
```

**Upload de fichier**
```bash
POST /api/videos/upload
Content-Type: multipart/form-data

file: <binary-video-data>
```

**Récupérer les fichiers**
```bash
GET /api/videos
Authorization: Bearer <token>
```

---

## 📁 Architecture du projet

```
spltchr/
├── server/                    # Backend Spring Boot
│   ├── src/main/java/spltchr/
│   │   ├── controllers/       # Endpoints REST
│   │   ├── services/          # Logique métier
│   │   ├── models/            # Entités JPA
│   │   ├── repositories/      # Accès données (JPA)
│   │   └── statics/           # Utilitaires (AWS, etc.)
│   ├── pom.xml                # Dépendances Maven
│   └── Dockerfile
│
├── front-js/                  # Frontend React + TypeScript
│   ├── src/
│   │   ├── components/        # Composants React
│   │   ├── Config/            # Configuration (i18n, etc.)
│   │   ├── UserManager/       # Authentification UI
│   │   ├── Router.tsx         # Routage
│   │   └── App.tsx            # Composant principal
│   ├── public/                # Assets statiques
│   ├── package.json           # Dépendances npm
│   ├── tsconfig.json          # Configuration TypeScript
│   ├── vite.config.ts         # Configuration Vite
│   └── Dockerfile
│
├── deploiement/               # Configuration Docker & déploiement
│   ├── docker-compose.yml
│   ├── docker-compose.dev.yml
│   └── README.md
│
└── doc/                       # Documentation par sprint
    ├── SPRINT-1/
    ├── SPRINT-2/
    └── ... SPRINT-17/
```

---

## 🎓 Compétences validées

### Architectures & Design

- ✅ **Architecture MVC** : Séparation claire entre contrôleurs, services et modèles
- ✅ **Design Patterns** : Factory, Singleton, Repository, Service Locator
- ✅ **API REST** : Principes RESTful, stateless, versioning
- ✅ **Architecture en couches** : Isolation des responsabilités (web, métier, données)

### Programmation Orientée Objet (POO)

- ✅ **Héritage & Polymorphisme** : Entités JPA avec relations
- ✅ **Encapsulation** : Contrôle d'accès et propriétés privées
- ✅ **Abstraction** : Interfaces et classes abstraites pour les services

### Backend Java / Spring Boot

- ✅ **Spring Framework** : IoC, Dependency Injection, Annotations
- ✅ **Spring Security** : Authentification, autorisation, CSRF
- ✅ **Spring Data JPA** : Requêtes CRUD, custom repositories
- ✅ **Gestion des transactions** : @Transactional, rollback
- ✅ **Gestion d'exceptions** : Handlers globaux (@ControllerAdvice)

### Frontend Moderne

- ✅ **React Functional Components** : Hooks (useState, useEffect, useContext)
- ✅ **TypeScript** : Typage fort, interfaces, génériques
- ✅ **Routage côté client** : Navigation sans rechargement
- ✅ **Composabilité** : Réutilisabilité et composition de composants
- ✅ **CSS moderne** : Tailwind, responsive design

### DevOps & Infrastructure

- ✅ **Docker & Containerisation** : Multi-container avec Compose
- ✅ **Intégration AWS** : S3, IAM, SDK configuration
- ✅ **Base de données** : MySQL, migrations, script d'import (import.sql)

### Outils & Méthodologies

- ✅ **Build Tools** : Maven (backend), Vite (frontend)
- ✅ **Linting** : ESLint pour la qualité du code
- ✅ **Contrôle de version** : Git & branching strategy
- ✅ **Agile/Scrum** : Sprints de développement (17 sprints documentés)

---

## 📝 Auteurs

| Nom | Prénom |
|-----|-------|
|Yanis | El Khabbouzi|
|Mathys | Bollengier|
|Thomas | SMEECKAERT|
|Hugo | Desmons|
|Kylian | Robin|
|Mohamed | Taarit|

**Promotion** : 2023-2026 - Université de Lille  
**Contexte** : StartupWeek 2026 - Innovation & Entrepreneurship  
**Date** : 2026

---

## 🎯 Ressources complémentaires

- 📚 [Documentation des sprints](doc/)
- 📖 [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- 📖 [React Documentation](https://react.dev/)
- 📖 [AWS S3 Documentation](https://docs.aws.amazon.com/s3/)

---

**Made during StartupWeek 2026**
