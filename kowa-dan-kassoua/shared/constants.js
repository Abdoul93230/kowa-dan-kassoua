// Rôles utilisateurs
export const USER_ROLES = {
  BUYER: 'buyer',
  SELLER: 'seller',
  DELIVERY: 'delivery',
  ADMIN: 'admin'
};

// Catégories de produits
export const PRODUCT_CATEGORIES = {
  FOOD: 'food',
  CLOTHING: 'clothing',
  ELECTRONICS: 'electronics',
  FURNITURE: 'furniture',
  BEAUTY: 'beauty',
  SERVICES: 'services',
  AGRICULTURE: 'agriculture',
  CRAFTS: 'crafts',
  OTHER: 'other'
};

// Labels des catégories
export const CATEGORY_LABELS = {
  food: 'Alimentation',
  clothing: 'Vêtements',
  electronics: 'Électronique',
  furniture: 'Meubles',
  beauty: 'Beauté',
  services: 'Services',
  agriculture: 'Agriculture',
  crafts: 'Artisanat',
  other: 'Autre'
};

// Unités de prix
export const PRICE_UNITS = {
  UNIT: 'unit',
  KG: 'kg',
  LITER: 'liter',
  METER: 'meter',
  HOUR: 'hour',
  DAY: 'day'
};

// Labels des unités
export const UNIT_LABELS = {
  unit: 'Unité',
  kg: 'Kilogramme',
  liter: 'Litre',
  meter: 'Mètre',
  hour: 'Heure',
  day: 'Jour'
};

// Méthodes de paiement
export const PAYMENT_METHODS = {
  CASH: 'cash',
  ORANGE_MONEY: 'orange_money',
  MKOUDI: 'mkoudi',
  MYNITA: 'mynita',
  AMANATA: 'amanata',
  CARD: 'card',
  ON_DELIVERY: 'on_delivery'
};

// Labels des méthodes de paiement
export const PAYMENT_LABELS = {
  cash: 'Espèces',
  orange_money: 'Orange Money',
  mkoudi: 'M-Koudi',
  mynita: 'MyNita',
  amanata: 'AmanaTa',
  card: 'Carte bancaire',
  on_delivery: 'Paiement à la livraison'
};

// Statuts de commande
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
};

// Labels des statuts de commande
export const ORDER_STATUS_LABELS = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  processing: 'En préparation',
  shipped: 'Expédiée',
  delivered: 'Livrée',
  cancelled: 'Annulée'
};

// Statuts de livraison
export const DELIVERY_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  PICKED_UP: 'picked_up',
  IN_TRANSIT: 'in_transit',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
};

// Labels des statuts de livraison
export const DELIVERY_STATUS_LABELS = {
  pending: 'En attente',
  accepted: 'Acceptée',
  picked_up: 'Récupérée',
  in_transit: 'En transit',
  delivered: 'Livrée',
  cancelled: 'Annulée'
};

// Types de véhicules
export const VEHICLE_TYPES = {
  BIKE: 'bike',
  MOTORCYCLE: 'motorcycle',
  TRICYCLE: 'tricycle',
  CAR: 'car',
  FOOT: 'foot'
};

// Labels des véhicules
export const VEHICLE_LABELS = {
  bike: 'Vélo',
  motorcycle: 'Moto',
  tricycle: 'Moto tricycle',
  car: 'Voiture',
  foot: 'À pied'
};

// Types de messages
export const MESSAGE_TYPES = {
  TEXT: 'text',
  AUDIO: 'audio',
  IMAGE: 'image'
};

// Statuts de paiement
export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded'
};

// Configuration par défaut
export const DEFAULT_CONFIG = {
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_AUDIO_DURATION: 120, // 2 minutes
  DEFAULT_SEARCH_RADIUS: 10000, // 10km
  ITEMS_PER_PAGE: 20,
  MAX_IMAGES_PER_PRODUCT: 5
};

module.exports = {
  USER_ROLES,
  PRODUCT_CATEGORIES,
  CATEGORY_LABELS,
  PRICE_UNITS,
  UNIT_LABELS,
  PAYMENT_METHODS,
  PAYMENT_LABELS,
  ORDER_STATUS,
  ORDER_STATUS_LABELS,
  DELIVERY_STATUS,
  DELIVERY_STATUS_LABELS,
  VEHICLE_TYPES,
  VEHICLE_LABELS,
  MESSAGE_TYPES,
  PAYMENT_STATUS,
  DEFAULT_CONFIG
};
