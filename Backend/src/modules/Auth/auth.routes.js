const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');
const validateMiddleware = require('../../middleware/validate.middleware');
const { loginSchema, registerSchema } = require('./auth.schema');

router.post('/login', validateMiddleware(loginSchema), authController.login);
router.post('/register', validateMiddleware(registerSchema), authController.register);

module.exports = router;
