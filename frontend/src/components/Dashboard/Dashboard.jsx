// frontend/src/components/Dashboard/Dashboard.jsx

import React, { useEffect, useState } from 'react';
import { Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { spotifyAPI, youtubeAPI } from '../../services/apiClient';
import PlaylistList from '../Playlists/PlaylistList';

export default function Dashboard({ user, onUserUpdate }) {
  const [spotifyPlaylists, setSpotifyPlaylists] = useState([]);
  const [youtubePlaylists, setYoutubePlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPlaylists() {
      setLoading(true);
      try {
        if (user.hasSpotify) {
          const { data } = await spotifyAPI.getPlaylists();
          setSpotifyPlaylists(data.playlists.items || []);
        }
        if (user.hasYoutube) {
          const { data } = await youtubeAPI.getPlaylists();
          setYoutubePlaylists(data.playlists || []);
        }
      } catch (err) {
        setError('Failed to load playlists.');
      } finally {
        setLoading(false);
      }
    }
    fetchPlaylists();
  }, [user]);

  if (loading) {
    return (
      <Container sx={{ textAlign: 'center', mt: 4 }}>
        <Typography>Loading your playlists…</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ textAlign: 'center', mt: 4 }}>
        <Typography color="error">{error}</Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Welcome, {user.displayName}
      </Typography>

      {/* Show connect button if not connected to Spotify */}
      {!user.hasSpotify && (
        <Button
          variant="contained"
          color="secondary"
          sx={{ mb: 2 }}
          href={`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/auth/spotify`}
        >
          Connect Spotify
        </Button>
      )}

      <Grid container spacing={4}>
        {user.hasSpotify && (
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>Spotify Playlists</Typography>
                <PlaylistList playlists={spotifyPlaylists} source="spotify" />
              </CardContent>
            </Card>
          </Grid>
        )}
        {user.hasYoutube && (
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>YouTube Music Playlists</Typography>
                <PlaylistList playlists={youtubePlaylists} source="youtube" />
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>

      {(user.hasSpotify && user.hasYoutube) && (
        <Button
          variant="contained"
          color="primary"
          sx={{ mt: 4 }}
          href="/compare"
        >
          Compare Playlists
        </Button>
      )}
    </Container>
);
}
