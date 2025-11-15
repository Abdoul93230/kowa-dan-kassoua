# Architecture Technique - Kowa Dan Kassoua

## Vue d'ensemble

Le projet Kowa Dan Kassoua est structuré en **monorepo** avec 3 applications principales partageant du code commun.

```
┌─────────────────────────────────────────────────────────┐
│                   Kowa Dan Kassoua                       │
│                  Monorepo Architecture                   │
└─────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
┌───────▼──────┐   ┌───────▼──────┐   ┌───────▼──────┐
│ Frontend Web │   │    Mobile    │   │   Backend    │
│  (Next.js)   │   │ (React Nat.) │   │(Node.js/Exp) │
└──────┬───────┘   └──────┬───────┘   └──────┬───────┘
       │                  │                  │
       └──────────────────┼──────────────────┘
                          │
                   ┌──────▼──────┐
                   │   Shared    │
                   │(Constants & │
                   │   Utils)    │
                   └─────────────┘
```

## Stack Technique Complète

### Frontend Web
- **Framework**: Next.js 14+ (App Router)
- **Langage**: JavaScript (pas de TypeScript)
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Temps Réel**: Socket.io Client
- **Formulaires**: React Hook Form
- **PWA**: Service Worker natif Next.js

### Mobile
- **Framework**: React Native
- **SDK**: Expo 54
- **Langage**: JavaScript (pas de TypeScript)
- **Navigation**: Expo Router (file-based)
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Temps Réel**: Socket.io Client
- **Permissions**: Expo Modules

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Base de données**: MongoDB + Mongoose
- **Authentification**: JWT + Refresh Tokens
- **Temps Réel**: Socket.io
- **Validation**: Express Validator
- **Sécurité**: Helmet, CORS, Rate Limiting
- **Upload**: Multer + Cloudinary
- **Compression**: Compression middleware

### Services Externes
- **MongoDB Atlas**: Base de données cloud
- **Cloudinary**: Stockage et CDN médias
- **Google Vision API**: OCR et reconnaissance d'image
- **Firebase**: Notifications push (FCM)
- **Render**: Hébergement backend
- **SMS Provider**: Envoi OTP (à définir)

## Architecture Backend (MVC)

```
backend/
├── src/
│   ├── server.js              # Point d'entrée
│   ├── config/                # Configurations
│   │   ├── database.js        # MongoDB connection
│   │   └── cloudinary.js      # Cloudinary setup
│   ├── models/                # Mongoose schemas
│   │   ├── User.js            # Utilisateurs
│   │   ├── Product.js         # Produits
│   │   ├── Order.js           # Commandes
│   │   ├── Message.js         # Messages
│   │   └── Review.js          # Avis
│   ├── controllers/           # Business logic
│   │   ├── auth.controller.js
│   │   ├── product.controller.js
│   │   ├── order.controller.js
│   │   └── ...
│   ├── routes/                # API routes
│   │   ├── auth.routes.js
│   │   ├── product.routes.js
│   │   └── ...
│   ├── middleware/            # Custom middleware
│   │   ├── auth.js            # JWT verification
│   │   ├── errorHandler.js
│   │   └── upload.js
│   └── utils/                 # Utilitaires
│       ├── sms.js
│       ├── ocr.js
│       └── ...
```

## Modèle de Données

### User
```javascript
{
  phone: String,           // Numéro de téléphone unique
  password: String,        // Hash bcrypt
  role: String,           // buyer | seller | delivery | admin
  profile: {
    firstName, lastName, avatar, bio
  },
  location: {
    type: Point,
    coordinates: [lng, lat],
    address: {...}
  },
  shopInfo: {...},        // Pour vendeurs
  deliveryInfo: {...},    // Pour livreurs
  isVerified: Boolean,
  refreshToken: String
}
```

### Product
```javascript
{
  seller: ObjectId,
  title: String,
  description: { text, audio },
  category: String,
  images: [{ url, publicId }],
  price: { amount, unit, currency },
  stock: { quantity, isAvailable },
  location: { type: Point, coordinates },
  paymentMethods: [String],
  aiMetadata: { detectedObjects, extractedText, tags },
  rating: { average, count },
  views: Number
}
```

### Order
```javascript
{
  buyer: ObjectId,
  items: [{
    product: ObjectId,
    seller: ObjectId,
    quantity: Number,
    price: Number
  }],
  delivery: {
    driver: ObjectId,
    location: Point,
    price: { proposed, final },
    status: String,
    tracking: [{ status, location, timestamp }]
  },
  payment: {
    method: String,
    status: String,
    amount: { subtotal, delivery, total }
  },
  status: String
}
```

## Flux d'Authentification

```
Client → POST /api/auth/register
       ↓
Backend → Créer utilisateur
       → Hasher mot de passe
       → Générer JWT + Refresh Token
       ↓
Client ← { user, token, refreshToken }
       → Stocker tokens (localStorage/SecureStore)
       → Inclure dans headers: Authorization: Bearer <token>
```

## Communication Temps Réel (Socket.io)

```javascript
// Connexion
socket.on('connection', (socket) => {
  
  // Rejoindre une conversation
  socket.on('join_room', (roomId) => {
    socket.join(roomId);
  });
  
  // Envoyer un message
  socket.on('send_message', (data) => {
    io.to(data.roomId).emit('receive_message', data);
  });
  
  // Tracking livraison
  socket.on('update_location', (data) => {
    io.to(data.orderId).emit('location_updated', data);
  });
});
```

## Flux de Données

### Création de Produit avec IA

```
Mobile/Web → Upload image
          ↓
Backend → Upload vers Cloudinary
       → Appel Google Vision API (OCR)
       → Extraction texte + détection objets
       → Sauvegarde produit avec métadonnées IA
          ↓
Client ← Produit créé avec description auto
```

### Recherche par Proximité

```
Client → Envoyer coordonnées GPS
       ↓
Backend → MongoDB Geospatial Query
       → $near avec $maxDistance
       → Sort par distance
       ↓
Client ← Produits triés par proximité
```

## Sécurité

### Middleware d'Authentification
```javascript
protect → Vérifier JWT token
       → Décoder payload
       → Récupérer utilisateur
       → Attacher à req.user
```

### Autorisations (RBAC)
```javascript
authorize('seller', 'admin') → Vérifier req.user.role
                             → 403 si non autorisé
```

### Protection
- Helmet (headers sécurisés)
- CORS (origines autorisées)
- Rate Limiting (100 req/15min)
- Validation des entrées
- Hash bcrypt (10 rounds)
- JWT expiration (7 jours)

## Optimisations Performance

### Backend
- Compression middleware
- Index MongoDB (géospatial, texte)
- Pagination système
- Caching (à implémenter)
- Connection pooling MongoDB

### Frontend/Mobile
- Lazy loading images
- Infinite scroll
- Optimistic UI updates
- Offline mode (Service Worker)
- Image optimization Cloudinary

## Déploiement

### Backend
- **Plateforme**: Render
- **Variables d'env**: .env via dashboard
- **Auto-scaling**: Actif
- **Monitoring**: Logs Render

### Frontend Web
- **Plateforme**: Vercel / Netlify
- **Build**: `next build`
- **Déploiement**: Automatique (Git push)

### Mobile
- **Build**: EAS Build
- **Distribution**: Google Play + App Store
- **Updates**: EAS Update (OTA)

## Évolutivité Future

### Phase 2 (Lot 2)
- Paiement mobile intégré (APIs Orange Money, etc.)
- Commande vocale (Speech-to-Text)
- Recommandations ML personnalisées
- Analytics avancés
- Support multi-langues (Haoussa, Zarma, etc.)
- API publique pour partenaires

### Infrastructure
- Redis pour caching
- ElasticSearch pour recherche avancée
- CDN pour assets statiques
- Monitoring (Sentry, LogRocket)
- CI/CD automatisé (GitHub Actions)
