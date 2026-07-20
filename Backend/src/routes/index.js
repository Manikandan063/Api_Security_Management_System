const express = require('express');
const router = express.Router();
const authRoutes = require('../modules/Auth/auth.routes');
const applicationRoutes = require('../modules/Application/application.routes');
const apiKeyRoutes = require('../modules/ApiKey/apiKey.routes');
const requestLogRoutes = require('../modules/RequestLog/requestLog.routes');
const blockedIPRoutes = require('../modules/BlockedIP/blockedIP.routes');
const dashboardRoutes = require('../modules/Dashboard/dashboard.routes');
const analyticsRoutes = require('../modules/Analytics/analytics.routes');
const settingsRoutes = require('../modules/Settings/settings.routes');
const notificationRoutes = require('../modules/Notification/notification.routes');
const reportsRoutes = require('../modules/Reports/reports.routes');
const { successResponse } = require('../utils/responseHandler');

// Health check route
router.get('/health', (req, res) => {
  return successResponse(res, 'Server is healthy', { timestamp: new Date() });
});

// Module routes
router.use('/auth', authRoutes);
router.use('/applications', applicationRoutes);
router.use('/api-keys', apiKeyRoutes);
router.use('/request-logs', requestLogRoutes);
router.use('/blocked-ips', blockedIPRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/settings', settingsRoutes);
router.use('/notifications', notificationRoutes);
router.use('/reports', reportsRoutes);

module.exports = router;
