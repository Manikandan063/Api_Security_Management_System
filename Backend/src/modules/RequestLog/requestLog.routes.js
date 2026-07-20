const express = require('express');
const router = express.Router();
const requestLogController = require('./requestLog.controller');
const validateMiddleware = require('../../middleware/validate.middleware');
const authMiddleware = require('../../middleware/auth.middleware');
const { ingestLogSchema, getLogsSchema } = require('./requestLog.schema');

// Public route protected by x-api-key (handled in controller/service)
router.post('/ingest', validateMiddleware(ingestLogSchema), requestLogController.ingest);

// Protected routes for dashboard UI
router.get('/', authMiddleware, validateMiddleware(getLogsSchema), requestLogController.getLogs);

module.exports = router;
