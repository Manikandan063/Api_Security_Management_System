const { Notification } = require('../../models');

const createNotification = async (userId, title, message, type = 'info') => {
  return await Notification.create({ userId, title, message, type });
};

const getUserNotifications = async (userId, limit = 20) => {
  return await Notification.findAll({
    where: { userId },
    order: [['createdAt', 'DESC']],
    limit
  });
};

const markAsRead = async (id, userId) => {
  const notification = await Notification.findOne({ where: { id, userId } });
  if (notification) {
    await notification.update({ isRead: true });
  }
  return notification;
};

module.exports = {
  createNotification,
  getUserNotifications,
  markAsRead
};
