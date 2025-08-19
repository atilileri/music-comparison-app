const express = require('express');
const { spotifyService } = require('../services/spotifyService');
const { User } = require('../models/User');

const router = express.Router();

// Get user's Spotify playlists
router.get('/playlists', async (req, res) => {
  try {
    const user = await User.findByPk(req.user.userId);

    if (!user.spotifyAccessToken) {
      return res.status(401).json({ error: 'Spotify not connected' });
    }

    const playlists = await spotifyService.getUserPlaylists(user.spotifyAccessToken);
    res.json({ playlists });
  } catch (error) {
    console.error('Error fetching Spotify playlists:', error);

    if (error.response?.status === 401) {
      // Token expired, try to refresh
      try {
        const user = await User.findByPk(req.user.userId);
        const newToken = await spotifyService.refreshAccessToken(user.spotifyRefreshToken);

        user.spotifyAccessToken = newToken.access_token;
        user.spotifyTokenExpiry = new Date(Date.now() + newToken.expires_in * 1000);
        await user.save();

        const playlists = await spotifyService.getUserPlaylists(newToken.access_token);
        return res.json({ playlists });
      } catch (refreshError) {
        return res.status(401).json({ error: 'Failed to refresh Spotify token' });
      }
    }

    res.status(500).json({ error: 'Failed to fetch playlists' });
  }
});

// Get tracks from a specific playlist
router.get('/playlists/:playlistId/tracks', async (req, res) => {
  try {
    const { playlistId } = req.params;
    const user = await User.findByPk(req.user.userId);

    if (!user.spotifyAccessToken) {
      return res.status(401).json({ error: 'Spotify not connected' });
    }

    const tracks = await spotifyService.getPlaylistTracks(user.spotifyAccessToken, playlistId);
    res.json({ tracks });
  } catch (error) {
    console.error('Error fetching Spotify playlist tracks:', error);

    if (error.response?.status === 401) {
      try {
        const user = await User.findByPk(req.user.userId);
        const newToken = await spotifyService.refreshAccessToken(user.spotifyRefreshToken);

        user.spotifyAccessToken = newToken.access_token;
        user.spotifyTokenExpiry = new Date(Date.now() + newToken.expires_in * 1000);
        await user.save();

        const tracks = await spotifyService.getPlaylistTracks(newToken.access_token, req.params.playlistId);
        return res.json({ tracks });
      } catch (refreshError) {
        return res.status(401).json({ error: 'Failed to refresh Spotify token' });
      }
    }

    res.status(500).json({ error: 'Failed to fetch playlist tracks' });
  }
});

// Search for tracks on Spotify
router.get('/search', async (req, res) => {
  try {
    const { q, type = 'track', limit = 20 } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Search query required' });
    }

    const user = await User.findByPk(req.user.userId);

    if (!user.spotifyAccessToken) {
      return res.status(401).json({ error: 'Spotify not connected' });
    }

    const results = await spotifyService.searchTracks(user.spotifyAccessToken, q, type, limit);
    res.json({ results });
  } catch (error) {
    console.error('Error searching Spotify:', error);
    res.status(500).json({ error: 'Failed to search tracks' });
  }
});

module.exports = router;