import React from 'react';
import { 
  Container, 
  Typography, 
  Button, 
  Box, 
  Card, 
  CardContent,
  Grid,
  Paper
} from '@mui/material';
import { styled } from '@mui/material/styles';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';

const StyledHero = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #1DB954 0%, #191414 50%, #FF0000 100%)',
  minHeight: '80vh',
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.4)',
  }
}));

const ContentWrapper = styled(Box)({
  position: 'relative',
  zIndex: 1,
});

const LoginButton = styled(Button)(({ theme }) => ({
  margin: theme.spacing(1),
  padding: theme.spacing(1.5, 4),
  fontSize: '1.1rem',
  fontWeight: 600,
  borderRadius: 50,
  textTransform: 'none',
}));

const SpotifyButton = styled(LoginButton)(({ theme }) => ({
  backgroundColor: '#1DB954',
  color: 'white',
  '&:hover': {
    backgroundColor: '#1ed760',
  },
}));

const YouTubeButton = styled(LoginButton)(({ theme }) => ({
  backgroundColor: '#FF0000',
  color: 'white',
  '&:hover': {
    backgroundColor: '#ff1a1a',
  },
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  height: '100%',
  transition: 'transform 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateY(-4px)',
  },
}));

const LoginPage = () => {
  const handleSpotifyLogin = () => {
    window.location.href = '/api/auth/spotify';
  };

  const handleYouTubeLogin = () => {
    window.location.href = '/api/auth/youtube';
  };

  const features = [
    {
      title: 'Compare Playlists',
      description: 'Side-by-side comparison of your Spotify and YouTube Music playlists',
      icon: <CompareArrowsIcon sx={{ fontSize: 40, color: '#1DB954' }} />
    },
    {
      title: 'Track Analysis',
      description: 'Find common tracks and discover unique songs in each platform',
      icon: <MusicNoteIcon sx={{ fontSize: 40, color: '#FF0000' }} />
    },
    {
      title: 'Export Results',
      description: 'Export comparison results and create unified playlists',
      icon: <CompareArrowsIcon sx={{ fontSize: 40, color: '#1DB954' }} />
    }
  ];

  return (
    <>
      <StyledHero>
        <Container maxWidth="lg">
          <ContentWrapper>
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={8}>
                <Typography 
                  variant="h1" 
                  component="h1" 
                  sx={{ 
                    fontSize: { xs: '2.5rem', md: '4rem' }, 
                    fontWeight: 700,
                    mb: 2,
                    color: 'white'
                  }}
                >
                  Compare Your Music
                </Typography>
                <Typography 
                  variant="h5" 
                  component="p" 
                  sx={{ 
                    mb: 4,
                    color: 'rgba(255,255,255,0.8)',
                    lineHeight: 1.4
                  }}
                >
                  Connect your Spotify and YouTube Music accounts to compare playlists, 
                  find common tracks, and discover your music preferences across platforms.
                </Typography>

                <Box sx={{ mt: 4 }}>
                  <Typography variant="h6" sx={{ mb: 2, color: 'white' }}>
                    Get started by connecting your accounts:
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <SpotifyButton
                      variant="contained"
                      size="large"
                      onClick={handleSpotifyLogin}
                      startIcon={<MusicNoteIcon />}
                    >
                      Connect Spotify
                    </SpotifyButton>

                    <YouTubeButton
                      variant="contained"
                      size="large"
                      onClick={handleYouTubeLogin}
                      startIcon={<MusicNoteIcon />}
                    >
                      Connect YouTube Music
                    </YouTubeButton>
                  </Box>

                  <Typography 
                    variant="body2" 
                    sx={{ 
                      mt: 2, 
                      color: 'rgba(255,255,255,0.6)',
                      fontSize: '0.9rem'
                    }}
                  >
                    You can connect both platforms or start with just one
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </ContentWrapper>
        </Container>
      </StyledHero>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography 
          variant="h2" 
          component="h2" 
          align="center" 
          sx={{ mb: 6, fontWeight: 600 }}
        >
          Why Compare Your Music?
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <FeatureCard>
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Box sx={{ mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" component="h3" sx={{ mb: 2, fontWeight: 600 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </FeatureCard>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* How it Works Section */}
      <Box sx={{ bgcolor: 'background.paper', py: 8 }}>
        <Container maxWidth="lg">
          <Typography 
            variant="h2" 
            component="h2" 
            align="center" 
            sx={{ mb: 6, fontWeight: 600 }}
          >
            How It Works
          </Typography>

          <Grid container spacing={4} justifyContent="center">
            {[
              { step: '1', title: 'Connect', description: 'Link your Spotify and/or YouTube Music accounts securely' },
              { step: '2', title: 'Import', description: 'We automatically fetch your playlists and saved music' },
              { step: '3', title: 'Compare', description: 'View side-by-side comparisons and find common tracks' },
              { step: '4', title: 'Export', description: 'Save results and create unified playlists' }
            ].map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Paper 
                  elevation={2}
                  sx={{ 
                    p: 3, 
                    textAlign: 'center', 
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}
                >
                  <Typography 
                    variant="h3" 
                    sx={{ 
                      color: 'primary.main', 
                      fontWeight: 700, 
                      mb: 2 
                    }}
                  >
                    {item.step}
                  </Typography>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default LoginPage;