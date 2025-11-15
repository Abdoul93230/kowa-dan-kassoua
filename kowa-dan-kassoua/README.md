# Kowa Dan Kassoua - Marketplace Informelle

## 📋 Description du Projet

Plateforme de marketplace virtuelle pour le secteur informel au Niger, reliant vendeurs, acheteurs et livreurs avec des fonctionnalités d'IA (reconnaissance d'image, commandes vocales, recommandations).

**Client:** Hassan Maïssoro  
**Développeur:** SmartLimb  
**Date de démarrage:** Novembre 2025

## 🏗️ Architecture du Projet

Ce projet est organisé en monorepo avec 3 applications principales :

```
kowa-dan-kassoua/
├── frontend-web/      # Application web Next.js
├── backend/           # API Node.js + Express + MongoDB
├── mobile/            # Application mobile React Native + Expo
├── shared/            # Code partagé (constantes, utils, types)
└── docs/              # Documentation technique
```

## 🛠️ Stack Technique

### Frontend Web
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **Langage:** JavaScript (pas de TypeScript)
- **Fonctionnalités:** SSR, PWA, Responsive Design

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Base de données:** MongoDB Atlas
- **Authentication:** JWT + SMS OTP
- **Messagerie:** Socket.io (WebSocket)
- **Stockage:** Cloudinary (images/vidéos)

### Mobile
- **Framework:** React Native
- **Plateforme:** Expo SDK 54
- **Navigation:** Expo Router / React Navigation
- **Langage:** JavaScript (pas de TypeScript)

### Services Externes
- Google Vision API (OCR)
- Firebase Cloud Messaging (notifications)
- Cloudinary (CDN média)
- MongoDB Atlas (BDD cloud)

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+ et npm
- MongoDB (local ou Atlas)
- Expo CLI
- Git

### Installation

1. **Cloner le projet**
```bash
git clone <repo-url>
cd kowa-dan-kassoua
```

2. **Backend**
```bash
cd backend
npm install
cp .env.example .env
# Configurer les variables d'environnement
npm run dev
```

3. **Frontend Web**
```bash
cd frontend-web
npm install
cp .env.example .env.local
npm run dev
```

4. **Mobile**
```bash
cd mobile
npm install
cp .env.example .env
npx expo start
```

## 📱 Fonctionnalités Principales

### Phase 1 - MVP (Lot 1)
- ✅ Authentification sécurisée (SMS OTP)
- ✅ Profils utilisateurs (Vendeur, Acheteur, Livreur)
- ✅ Gestion des annonces (produits/services)
- ✅ Recherche et filtrage avancés
- ✅ Géolocalisation et proximité
- ✅ Messagerie temps réel
- ✅ Notifications push
- ✅ Système de notation
- ✅ OCR basique (extraction texte images)

### Phase 2 - Fonctionnalités Avancées (Lot 2)
- 🔄 Paiement mobile intégré (Orange Money, M-Koudi)
- 🔄 Suivi livraison GPS temps réel
- 🔄 Commande vocale en langues locales
- 🔄 Recommandations IA personnalisées
- 🔄 Analytics avancés

## 👥 Acteurs du Système

### 1. Vendeurs
- Création compte via numéro téléphone
- Ajout produits/services avec photos
- Description textuelle et/ou vocale
- Géolocalisation boutique/domicile
- Moyens de paiement acceptés

### 2. Acheteurs
- Navigation sans compte
- Recherche par proximité
- Panier et commandes
- Chat avec vendeurs
- Notation et commentaires

### 3. Livreurs
- Vérification CNI obligatoire
- Association vendeur-livreur automatique
- Négociation prix livraison
- Tracking GPS en temps réel
- Système de notation

## 📦 Scripts Disponibles

Voir les README spécifiques dans chaque dossier :
- [Frontend Web](./frontend-web/README.md)
- [Backend](./backend/README.md)
- [Mobile](./mobile/README.md)

## 🔒 Sécurité et Confidentialité

- Chiffrement TLS 1.3
- JWT + Refresh Tokens
- RBAC (Role-Based Access Control)
- Protection données personnelles (RGPD)
- Audit trails

## 📞 Support

**SmartLimb**  
Email: abdoulrazak9323@gmail.com  
Tél: +227 87 72 75 01

## 📄 Licence

Propriétaire - Tous droits réservés © 2025 SmartLimb
