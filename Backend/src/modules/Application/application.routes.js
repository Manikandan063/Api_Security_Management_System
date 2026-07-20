const express = require('express');
const router = express.Router();
const applicationController = require('./application.controller');
const validateMiddleware = require('../../middleware/validate.middleware');
const authMiddleware = require('../../middleware/auth.middleware');
const { createApplicationSchema, updateApplicationSchema, getApplicationSchema } = require('./application.schema');

router.use(authMiddleware);

router.post('/', validateMiddleware(createApplicationSchema), applicationController.create);
router.get('/', applicationController.getAll);
router.get('/:id', validateMiddleware(getApplicationSchema), applicationController.getById);
router.put('/:id', validateMiddleware(updateApplicationSchema), applicationController.update);
router.delete('/:id', validateMiddleware(getApplicationSchema), applicationController.remove);

module.exports = router;
