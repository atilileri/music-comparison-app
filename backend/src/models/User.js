// backend/src/models/User.js

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  spotifyId: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: true,
  },
  googleId: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: true,
  },
  displayName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
    validate: {
      isEmail: true,
    },
  },
  profilePicture: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  spotifyAccessToken: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  spotifyRefreshToken: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  spotifyTokenExpiry: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  youtubeAccessToken: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  youtubeRefreshToken: {
    type: DataTypes.TEXT,
    allowNull: true,
  }
}, {
  tableName: 'users',
  timestamps: true,
});

module.exports = { User };
