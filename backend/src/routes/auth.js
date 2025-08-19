require('dotenv').config({ path: '../.env' });
const express = require('express');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const SpotifyStrategy = require('passport-spotify').Strategy;
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { User } = require('../models/User');

const router = express.Router();

console.log('SPOTIFY_CLIENT_ID:', process.env.SPOTIFY_CLIENT_ID);

// Configure Spotify OAuth strategy
passport.use(new SpotifyStrategy({
  clientID: process.env.SPOTIFY_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
  callbackURL: process.env.SPOTIFY_REDIRECT_URI
}, async (accessToken, refreshToken, expires_in, profile, done) => {
  try {
    let user = await User.findOne({ where: { spotifyId: profile.id } });

    if (user) {
      // Update existing user
      user.spotifyAccessToken = accessToken;
      user.spotifyRefreshToken = refreshToken;
      user.spotifyTokenExpiry = new Date(Date.now() + expires_in * 1000);
      await user.save();
    } else {
      // Create new user
      user = await User.create({
        spotifyId: profile.id,
        displayName: profile.displayName,
        email: profile.emails?.[0]?.value,
        profilePicture: profile.photos?.[0]?.value,
        spotifyAccessToken: accessToken,
        spotifyRefreshToken: refreshToken,
        spotifyTokenExpiry: new Date(Date.now() + expires_in * 1000)
      });
    }

    return done(null, user);
  } catch (error) {
    return done(error, null);
  }
}));

// Configure Google OAuth strategy for YouTube Music
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_REDIRECT_URI,
  scope: ['profile', 'email', 'https://www.googleapis.com/auth/youtube.readonly']
}, async (accessToken, refreshToken, profile, done) => {
  try {
    let user = await User.findOne({ where: { googleId: profile.id } });

    if (user) {
      // Update existing user
      user.youtubeAccessToken = accessToken;
      user.youtubeRefreshToken = refreshToken;
      await user.save();
    } else {
      // Create new user or update existing one by email
      const existingUser = await User.findOne({ 
        where: { email: profile.emails?.[0]?.value } 
      });

      if (existingUser) {
        existingUser.googleId = profile.id;
        existingUser.youtubeAccessToken = accessToken;
        existingUser.youtubeRefreshToken = refreshToken;
        await existingUser.save();
        user = existingUser;
      } else {
        user = await User.create({
          googleId: profile.id,
          displayName: profile.displayName,
          email: profile.emails?.[0]?.value,
          profilePicture: profile.photos?.[0]?.value,
          youtubeAccessToken: accessToken,
          youtubeRefreshToken: refreshToken
        });
      }
    }

    return done(null, user);
  } catch (error) {
    return done(error, null);
  }
}));

// Spotify authentication routes
router.get('/spotify', 
  passport.authenticate('spotify', {
    scope: ['user-read-private', 'user-read-email', 'playlist-read-private', 'playlist-read-collaborative']
  })
);

router.get('/spotify/callback',
  passport.authenticate('spotify', { session: false }),
  async (req, res) => {
    try {
      const token = jwt.sign(
        { userId: req.user.id, spotifyId: req.user.spotifyId },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
      );

      // Set HTTP-only cookie
      res.cookie('authToken', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      res.redirect(`${process.env.FRONTEND_URL}/dashboard?auth=spotify`);
    } catch (error) {
      res.redirect(`${process.env.FRONTEND_URL}?error=auth_failed`);
    }
  }
);

// YouTube/Google authentication routes
router.get('/youtube',
  passport.authenticate('google', {
    scope: ['profile', 'email', 'https://www.googleapis.com/auth/youtube.readonly']
  })
);

router.get('/youtube/callback',
  passport.authenticate('google', { session: false }),
  async (req, res) => {
    try {
      const token = jwt.sign(
        { userId: req.user.id, googleId: req.user.googleId },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
      );

      res.cookie('authToken', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      res.redirect(`${process.env.FRONTEND_URL}/dashboard?auth=youtube`);
    } catch (error) {
      res.redirect(`${process.env.FRONTEND_URL}?error=auth_failed`);
    }
  }
);

// Get current user
router.get('/me', async (req, res) => {
  try {
    const token = req.cookies.authToken;

    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(decoded.userId, {
      attributes: ['id', 'displayName', 'email', 'profilePicture', 'spotifyId', 'googleId']
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      user: {
        id: user.id,
        displayName: user.displayName,
        email: user.email,
        profilePicture: user.profilePicture,
        hasSpotify: !!user.spotifyId,
        hasYoutube: !!user.googleId
      }
    });
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

// Logout
router.post('/logout', (req, res) => {
  res.clearCookie('authToken');
  res.json({ message: 'Logged out successfully' });
});

module.exports = router;