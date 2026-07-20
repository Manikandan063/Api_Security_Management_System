const notificationService = require('./notification.service');
const { successResponse, errorResponse } = require('../../utils/responseHandler');

const getNotifications = async (req, res) => {
  try {
    const data = await notificationService.getUserNotifications(req.user.id);
    return successResponse(res, 'Notifications retrieved successfully', data);
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

const markRead = async (req, res) => {
  try {
    await notificationService.markAsRead(req.params.id, req.user.id);
    return successResponse(res, 'Notification marked as read', {});
  } catch (error) {
    return errorResponse(res, error.message, [], 400);
  }
};

module.exports = {
  getNotifications,
  markRead
};
