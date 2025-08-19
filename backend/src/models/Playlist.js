// backend/src/models/Playlist.js

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Playlist = sequelize.define('Playlist', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  platform: {
    type: DataTypes.ENUM('spotify', 'youtube'),
    allowNull: false,
  },
  playlist_id: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'playlists',
  timestamps: true,
  underscored: true,
});

module.exports = { Playlist };
