const express = require('express');
const router = express.Router();
const apiKeyController = require('./apiKey.controller');
const validateMiddleware = require('../../middleware/validate.middleware');
const authMiddleware = require('../../middleware/auth.middleware');
const { createApiKeySchema, updateApiKeySchema, getApiKeySchema, revokeApiKeySchema } = require('./apiKey.schema');

router.use(authMiddleware);

router.post('/', validateMiddleware(createApiKeySchema), apiKeyController.create);
router.get('/', apiKeyController.getForApplication);
router.get('/:id', validateMiddleware(getApiKeySchema), apiKeyController.getById);
router.put('/:id', validateMiddleware(updateApiKeySchema), apiKeyController.update);
router.patch('/:id/revoke', validateMiddleware(revokeApiKeySchema), apiKeyController.revoke);
router.delete('/:id', validateMiddleware(getApiKeySchema), apiKeyController.remove);

module.exports = router;
