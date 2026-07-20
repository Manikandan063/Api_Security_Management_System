const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const { v4: uuidv4 } = require('uuid');

const BlockedIP = sequelize.define('BlockedIP', {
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
  ipAddress: {
    type: DataTypes.STRING,
    allowNull: false
  },
  reason: {
    type: DataTypes.STRING,
    allowNull: true
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: true // null means permanent block
  }
}, {
  tableName: 'blocked_ips',
  timestamps: true
});

module.exports = BlockedIP;
