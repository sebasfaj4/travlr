const express = require('express');
const router = express.Router();
const passport = require('passport');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

const jwtAuth = passport.authenticate('jwt', { session: false });

// Auth endpoints — open to all
router.post('/register', authController.register);
router.post('/login', authController.login);

// Trip read endpoints — public
router.get('/trips', tripsController.tripsList);
router.get('/trips/:tripCode', tripsController.tripsFindCode);

// Trip write endpoints — require valid JWT
router.post('/trips', jwtAuth, tripsController.tripsAddTrip);
router.put('/trips/:tripCode', jwtAuth, tripsController.tripsUpdateTrip);
router.delete('/trips/:tripCode', jwtAuth, tripsController.tripsDeleteTrip);

module.exports = router;
