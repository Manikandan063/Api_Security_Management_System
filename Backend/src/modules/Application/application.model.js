const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const STATUS = require('../../constants/status');
const { v4: uuidv4 } = require('uuid');

const Application = sequelize.define('Application', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: () => uuidv4()
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  url: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM,
    values: Object.values(STATUS),
    defaultValue: STATUS.ACTIVE
  }
}, {
  tableName: 'applications',
  timestamps: true
});

module.exports = Application;
