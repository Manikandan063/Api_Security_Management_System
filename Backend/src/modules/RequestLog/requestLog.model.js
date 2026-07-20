const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const { v4: uuidv4 } = require('uuid');

const RequestLog = sequelize.define('RequestLog', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: () => uuidv4()
  },
  applicationId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'applications',
      key: 'id'
    },
    onDelete: 'CASCADE'
  },
  method: {
    type: DataTypes.STRING,
    allowNull: false
  },
  endpoint: {
    type: DataTypes.STRING,
    allowNull: false
  },
  statusCode: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  responseTimeMs: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  ipAddress: {
    type: DataTypes.STRING,
    allowNull: true
  },
  userAgent: {
    type: DataTypes.STRING,
    allowNull: true
  },
  requestSize: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  responseSize: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'request_logs',
  timestamps: true,
  updatedAt: false // Only need createdAt for logs
});

module.exports = RequestLog;
