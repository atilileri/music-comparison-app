import React from 'react';
import { Box, Container, Typography, Link, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledFooter = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  marginTop: 'auto',
  padding: theme.spacing(6, 0),
}));

const Footer = () => {
  return (
    <StyledFooter>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Music Comparison App
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Compare your Spotify and YouTube Music playlists to discover common tracks 
              and analyze your music preferences across platforms.
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Features
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • Playlist comparison<br />
              • Track analysis<br />
              • Export results<br />
              • Secure OAuth login
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Support
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <Link href="https://developer.spotify.com/" color="inherit">
                Spotify API
              </Link>
              <br />
              <Link href="https://developers.google.com/youtube" color="inherit">
                YouTube API
              </Link>
              <br />
              <Link href="https://github.com" color="inherit">
                Source Code
              </Link>
            </Typography>
          </Grid>
        </Grid>

        <Box mt={5}>
          <Typography variant="body2" color="text.secondary" align="center">
            {'© '}
            {new Date().getFullYear()}
            {' Music Comparison App. Built with React and Node.js.'}
          </Typography>
        </Box>
      </Container>
    </StyledFooter>
  );
};

export default Footer;