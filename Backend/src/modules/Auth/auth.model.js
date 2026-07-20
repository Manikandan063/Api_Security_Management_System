const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const ROLES = require('../../constants/roles');
const STATUS = require('../../constants/status');
const { v4: uuidv4 } = require('uuid');

const Auth = sequelize.define('Auth', {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: () => uuidv4()
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  role: {
    type: DataTypes.ENUM,
    values: Object.values(ROLES),
    defaultValue: ROLES.USER
  },
  status: {
    type: DataTypes.ENUM,
    values: Object.values(STATUS),
    defaultValue: STATUS.ACTIVE
  }
}, {
  tableName: 'users',
  timestamps: true
});

module.exports = Auth;
