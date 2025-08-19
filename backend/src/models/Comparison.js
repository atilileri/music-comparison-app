// backend/src/models/Comparison.js

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Comparison = sequelize.define('Comparison', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  spotify_playlist_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  youtube_playlist_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  result: {
    type: DataTypes.JSONB,
    allowNull: false,
  },
}, {
  tableName: 'comparisons',
  timestamps: true,
  underscored: true,
});

module.exports = { Comparison };
