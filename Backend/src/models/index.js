const { sequelize } = require('../config/db');

// Import models here
const Auth = require('../modules/Auth/auth.model');
const Application = require('../modules/Application/application.model');
const ApiKey = require('../modules/ApiKey/apiKey.model');
const RequestLog = require('../modules/RequestLog/requestLog.model');
const BlockedIP = require('../modules/BlockedIP/blockedIP.model');
const Notification = require('../modules/Notification/notification.model');

// Define associations if any
Auth.hasMany(Application, { foreignKey: 'userId', as: 'applications' });
Application.belongsTo(Auth, { foreignKey: 'userId', as: 'user' });

Auth.hasMany(Notification, { foreignKey: 'userId', as: 'notifications', onDelete: 'CASCADE' });
Notification.belongsTo(Auth, { foreignKey: 'userId', as: 'user' });

Application.hasMany(ApiKey, { foreignKey: 'applicationId', as: 'apiKeys', onDelete: 'CASCADE' });
ApiKey.belongsTo(Application, { foreignKey: 'applicationId', as: 'application' });

Application.hasMany(RequestLog, { foreignKey: 'applicationId', as: 'requestLogs', onDelete: 'CASCADE' });
RequestLog.belongsTo(Application, { foreignKey: 'applicationId', as: 'application' });

Application.hasMany(BlockedIP, { foreignKey: 'applicationId', as: 'blockedIps', onDelete: 'CASCADE' });
BlockedIP.belongsTo(Application, { foreignKey: 'applicationId', as: 'application' });

module.exports = {
  sequelize,
  Auth,
  Application,
  ApiKey,
  RequestLog,
  BlockedIP,
  Notification
};
