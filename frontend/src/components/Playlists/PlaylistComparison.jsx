// frontend/src/components/Playlists/PlaylistComparison.jsx

import React, { useState, useEffect } from 'react';
import {
  Container, Grid, Card, CardContent, Typography, Button, CircularProgress
} from '@mui/material';
import { playlistAPI } from '../../services/apiClient';
import TrackList from './TrackList';

export default function PlaylistComparison() {
  const [spotifyId, setSpotifyId] = useState(null);
  const [youtubeId, setYoutubeId] = useState(null);
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // On mount, parse query params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSpotifyId(params.get('spotifyId'));
    setYoutubeId(params.get('youtubeId'));
  }, []);

  useEffect(() => {
    if (spotifyId && youtubeId) {
      fetchComparison();
    }
  }, [spotifyId, youtubeId]);

  const fetchComparison = async () => {
    setLoading(true);
    try {
      const { data } = await playlistAPI.comparePlaylists(spotifyId, youtubeId);
      setComparison(data);
    } catch (err) {
      setError('Failed to compare playlists.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container sx={{ textAlign: 'center', mt: 4 }}>
        <CircularProgress />
        <Typography>Comparing playlists…</Typography>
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

  if (!comparison) {
    return null;
  }

  const { commonTracks, spotifyOnly, youtubeOnly } = comparison;

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>Comparison Results</Typography>
      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Common Tracks ({commonTracks.length})</Typography>
              <TrackList tracks={commonTracks} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Only Spotify ({spotifyOnly.length})</Typography>
              <TrackList tracks={spotifyOnly} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Only YouTube Music ({youtubeOnly.length})</Typography>
              <TrackList tracks={youtubeOnly} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Button
        sx={{ mt: 4 }}
        variant="outlined"
        onClick={() => window.location.href = '/dashboard'}
      >
        Back to Dashboard
      </Button>
    </Container>
);
}
