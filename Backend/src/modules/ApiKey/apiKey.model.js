const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const STATUS = require('../../constants/status');
const { v4: uuidv4 } = require('uuid');

const ApiKey = sequelize.define('ApiKey', {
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
  key: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: 'Default Key'
  },
  status: {
    type: DataTypes.ENUM,
    values: Object.values(STATUS),
    defaultValue: STATUS.ACTIVE
  },
  lastUsedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'api_keys',
  timestamps: true
});

module.exports = ApiKey;
