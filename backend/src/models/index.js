// backend/src/models/index.js

const { sequelize } = require('../config/database');
const { User } = require('./User');
const { Playlist } = require('./Playlist');
const { Track } = require('./Track');
const { Comparison } = require('./Comparison');

// Initialize associations if any (example)
// User.hasMany(Playlist, { foreignKey: 'user_id' });
// Playlist.belongsTo(User, { foreignKey: 'user_id' });

// Export all models and sequelize instance
module.exports = {
  sequelize,
  User,
  Playlist,
  Track,
  Comparison,
};
