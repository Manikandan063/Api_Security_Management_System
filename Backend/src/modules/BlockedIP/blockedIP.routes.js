const express = require('express');
const router = express.Router();
const blockedIPController = require('./blockedIP.controller');
const validateMiddleware = require('../../middleware/validate.middleware');
const authMiddleware = require('../../middleware/auth.middleware');
const { blockIPSchema, unblockIPSchema, getBlockedIPsSchema } = require('./blockedIP.schema');

router.use(authMiddleware);

router.post('/', validateMiddleware(blockIPSchema), blockedIPController.block);
router.get('/', validateMiddleware(getBlockedIPsSchema), blockedIPController.getBlocked);
router.delete('/:id', validateMiddleware(unblockIPSchema), blockedIPController.unblock);

module.exports = router;
