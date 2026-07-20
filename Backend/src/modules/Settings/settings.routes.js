const express = require('express');
const router = express.Router();
const settingsController = require('./settings.controller');
const authMiddleware = require('../../middleware/auth.middleware');

router.use(authMiddleware);

router.put('/profile', settingsController.updateProfile);

module.exports = router;
