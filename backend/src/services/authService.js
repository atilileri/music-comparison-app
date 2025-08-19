// backend/src/services/authService.js

const { User } = require('../models/User');

async function findOrCreateSpotifyUser(profile, accessToken, refreshToken, expiresIn) {
  let user = await User.findOne({ where: { spotifyId: profile.id } });
  const tokenExpiry = new Date(Date.now() + expiresIn * 1000);

  if (user) {
    user.spotifyAccessToken = accessToken;
    user.spotifyRefreshToken = refreshToken;
    user.spotifyTokenExpiry = tokenExpiry;
    await user.save();
  } else {
    user = await User.create({
      spotifyId: profile.id,
      displayName: profile.displayName,
      email: profile.emails?.[0]?.value,
      profilePicture: profile.photos?.[0]?.value,
      spotifyAccessToken: accessToken,
      spotifyRefreshToken: refreshToken,
      spotifyTokenExpiry: tokenExpiry
    });
  }
  return user;
}

async function findOrCreateGoogleUser(profile, accessToken, refreshToken) {
  let user = await User.findOne({ where: { googleId: profile.id } });

  if (user) {
    user.youtubeAccessToken = accessToken;
    user.youtubeRefreshToken = refreshToken;
    await user.save();
  } else {
    user = await User.findOne({ where: { email: profile.emails?.[0]?.value } });
    if (user) {
      user.googleId = profile.id;
      user.youtubeAccessToken = accessToken;
      user.youtubeRefreshToken = refreshToken;
      await user.save();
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
  return user;
}

module.exports = {
  findOrCreateSpotifyUser,
  findOrCreateGoogleUser
};
