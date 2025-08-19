// backend/src/database/migrations/001-create-users.js

'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('users', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      spotifyId: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: true
      },
      googleId: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: true
      },
      displayName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      email: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false
      },
      profilePicture: {
        type: Sequelize.STRING,
        allowNull: true
      },
      spotifyAccessToken: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      spotifyRefreshToken: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      spotifyTokenExpiry: {
        type: Sequelize.DATE,
        allowNull: true
      },
      youtubeAccessToken: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      youtubeRefreshToken: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('users');
  }
};
