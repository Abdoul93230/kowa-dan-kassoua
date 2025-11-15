const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth');

// @route   POST /api/auth/register
// @desc    Inscription utilisateur
// @access  Public
router.post('/register', [
  body('phone').isMobilePhone().withMessage('Numéro de téléphone invalide'),
  body('password').isLength({ min: 6 }).withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  body('role').isIn(['buyer', 'seller', 'delivery']).withMessage('Rôle invalide')
], authController.register);

// @route   POST /api/auth/login
// @desc    Connexion utilisateur
// @access  Public
router.post('/login', [
  body('phone').isMobilePhone().withMessage('Numéro de téléphone invalide'),
  body('password').exists().withMessage('Mot de passe requis')
], authController.login);

// @route   POST /api/auth/send-otp
// @desc    Envoyer code OTP
// @access  Public
router.post('/send-otp', authController.sendOTP);

// @route   POST /api/auth/verify-otp
// @desc    Vérifier code OTP
// @access  Public
router.post('/verify-otp', authController.verifyOTP);

// @route   POST /api/auth/refresh
// @desc    Rafraîchir token
// @access  Public
router.post('/refresh', authController.refreshToken);

// @route   POST /api/auth/logout
// @desc    Déconnexion
// @access  Private
router.post('/logout', protect, authController.logout);

// @route   GET /api/auth/me
// @desc    Obtenir utilisateur connecté
// @access  Private
router.get('/me', protect, authController.getMe);

module.exports = router;
