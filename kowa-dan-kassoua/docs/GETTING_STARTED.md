# Guide de Démarrage - Kowa Dan Kassoua

Ce guide vous aidera à configurer et lancer le projet Kowa Dan Kassoua en local.

## 📋 Prérequis

Assurez-vous d'avoir installé :

- **Node.js** 18+ ([télécharger](https://nodejs.org/))
- **npm** ou **yarn**
- **MongoDB** ([télécharger](https://www.mongodb.com/try/download/community) ou utiliser MongoDB Atlas)
- **Git**
- **Expo CLI** (pour mobile) : `npm install -g expo-cli`

Pour mobile :
- **Android Studio** (pour Android)
- **Xcode** (pour iOS, Mac uniquement)

## 🚀 Installation Complète

### 1. Cloner le projet

```bash
git clone <votre-repo-url>
cd kowa-dan-kassoua
```

### 2. Installer toutes les dépendances

**Option A : Installation automatique**
```bash
npm run install:all
```

**Option B : Installation manuelle**
```bash
# Backend
cd backend
npm install
cd ..

# Frontend Web
cd frontend-web
npm install
cd ..

# Mobile
cd mobile
npm install
cd ..
```

## ⚙️ Configuration

### Backend

1. Créer le fichier `.env` depuis l'exemple :
```bash
cd backend
cp .env.example .env
```

2. Éditer `backend/.env` :
```env
# MongoDB (local)
MONGODB_URI=mongodb://localhost:27017/kowa-dan-kassoua

# OU MongoDB Atlas (cloud)
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/kowa-dan-kassoua

# JWT
JWT_SECRET=votre_cle_secrete_tres_longue_et_complexe
JWT_REFRESH_SECRET=votre_refresh_secret_different

# Cloudinary (optionnel pour MVP)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

3. Démarrer MongoDB (si local) :
```bash
# Windows
net start MongoDB

# Mac/Linux
mongod
```

### Frontend Web

1. Créer le fichier `.env.local` :
```bash
cd frontend-web
cp .env.example .env.local
```

2. Éditer `frontend-web/.env.local` :
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

### Mobile

1. Créer le fichier `.env` :
```bash
cd mobile
cp .env.example .env
```

2. Éditer `mobile/.env` :
```env
API_URL=http://localhost:5000/api
SOCKET_URL=http://localhost:5000
```

**Note pour Android :** Remplacer `localhost` par l'IP de votre machine :
```env
API_URL=http://192.168.1.X:5000/api
```

## 🏃 Démarrage

### Backend (API)

```bash
cd backend
npm run dev
```

Le serveur démarre sur **http://localhost:5000**

Vérifier : http://localhost:5000/health

### Frontend Web

```bash
cd frontend-web
npm run dev
```

L'application web démarre sur **http://localhost:3000**

### Mobile

```bash
cd mobile
npm start
```

Expo DevTools s'ouvre dans le navigateur.

**Pour tester :**
- **Android** : Appuyez sur `a` ou scannez le QR code avec Expo Go
- **iOS** : Appuyez sur `i` ou scannez le QR code avec la caméra
- **Web** : Appuyez sur `w`

## 🔍 Vérification

### 1. Tester l'API Backend

```bash
# Test de santé
curl http://localhost:5000/health

# Inscription
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "phone": "+22790123456",
    "password": "test123",
    "role": "buyer"
  }'
```

### 2. Tester Frontend Web

Ouvrir http://localhost:3000 et vérifier :
- ✅ Page d'accueil affichée
- ✅ Navigation fonctionne
- ✅ Pas d'erreurs dans la console

### 3. Tester Mobile

Dans l'app Expo Go :
- ✅ Écran d'accueil affiché
- ✅ Navigation entre onglets
- ✅ Pas d'erreurs

## 🛠️ Commandes Utiles

### Racine du projet

```bash
# Installer toutes les dépendances
npm run install:all

# Nettoyer tous les node_modules
npm run clean        # Mac/Linux
npm run clean:windows  # Windows
```

### Backend

```bash
npm run dev          # Mode développement (nodemon)
npm start            # Mode production
```

### Frontend Web

```bash
npm run dev          # Développement
npm run build        # Build production
npm start            # Serveur production
npm run lint         # Vérifier le code
```

### Mobile

```bash
npm start            # Démarrer Expo
npm run android      # Lancer sur Android
npm run ios          # Lancer sur iOS (Mac)
npm run web          # Version web
```

## 🗄️ Configuration MongoDB Atlas (Cloud)

Si vous n'avez pas MongoDB en local :

1. Créer un compte sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Créer un cluster gratuit
3. Créer un utilisateur de base de données
4. Autoriser l'accès depuis n'importe où (0.0.0.0/0) pour le dev
5. Obtenir la chaîne de connexion :
   ```
   mongodb+srv://<username>:<password>@cluster.mongodb.net/kowa-dan-kassoua
   ```
6. Mettre à jour `backend/.env` avec cette URI

## 📱 Tester sur un appareil physique

### Android

1. Installer **Expo Go** depuis Play Store
2. S'assurer que le téléphone et l'ordinateur sont sur le même réseau WiFi
3. Scanner le QR code depuis Expo Go
4. **Important :** Mettre à jour `mobile/.env` avec l'IP locale :
   ```env
   API_URL=http://192.168.1.X:5000/api
   ```

### iOS

1. Installer **Expo Go** depuis App Store
2. Scanner le QR code avec l'appareil photo
3. Même remarque pour l'IP

## 🐛 Dépannage

### Backend ne démarre pas

```bash
# Vérifier MongoDB
mongod --version

# Vérifier le port 5000
# Windows
netstat -ano | findstr :5000

# Mac/Linux
lsof -i :5000
```

### Frontend ne compile pas

```bash
# Nettoyer le cache Next.js
cd frontend-web
rm -rf .next
npm run dev
```

### Mobile - Metro Bundler erreur

```bash
cd mobile
npx expo start -c  # Démarrer avec cache clear
```

### Erreur CORS

Vérifier que `FRONTEND_URL` dans `backend/.env` correspond à l'URL du frontend.

### MongoDB connexion refusée

```bash
# Vérifier que MongoDB tourne
# Windows
sc query MongoDB

# Mac
brew services list
```

## 📚 Documentation Additionnelle

- [Architecture Technique](./ARCHITECTURE.md)
- [Backend README](../backend/README.md)
- [Frontend Web README](../frontend-web/README.md)
- [Mobile README](../mobile/README.md)

## 🆘 Support

Pour toute question :
- **Email :** abdoulrazak9323@gmail.com
- **Téléphone :** +227 87 72 75 01

---

**Développé par SmartLimb** 🚀
