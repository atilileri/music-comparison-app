import axios from 'axios';

// Base API client configuration
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
  withCredentials: true,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging and auth
apiClient.interceptors.request.use(
  (config) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`🚀 ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    console.error('Response error:', error);

    if (error.response?.status === 401) {
      // Unauthorized - redirect to login
      console.log('Unauthorized access, redirecting to login...');
      window.location.href = '/';
    } else if (error.response?.status === 403) {
      // Forbidden
      console.log('Access forbidden');
    } else if (error.response?.status >= 500) {
      // Server error
      console.error('Server error occurred');
    }

    return Promise.reject(error);
  }
);

// API service functions
export const authAPI = {
  getCurrentUser: () => apiClient.get('/auth/me'),
  logout: () => apiClient.post('/auth/logout'),
};

export const spotifyAPI = {
  getPlaylists: () => apiClient.get('/spotify/playlists'),
  getPlaylistTracks: (playlistId) => apiClient.get(`/spotify/playlists/${playlistId}/tracks`),
  searchTracks: (query, type = 'track', limit = 20) => 
    apiClient.get(`/spotify/search?q=${encodeURIComponent(query)}&type=${type}&limit=${limit}`),
};

export const youtubeAPI = {
  getPlaylists: () => apiClient.get('/youtube/playlists'),
  getPlaylistTracks: (playlistId) => apiClient.get(`/youtube/playlists/${playlistId}/tracks`),
  searchTracks: (query, limit = 20) => 
    apiClient.get(`/youtube/search?q=${encodeURIComponent(query)}&limit=${limit}`),
};

export const playlistAPI = {
  comparePlaylists: (spotifyPlaylistId, youtubePlaylistId) =>
    apiClient.post('/playlists/compare', {
      spotifyPlaylistId,
      youtubePlaylistId,
    }),
  saveComparison: (comparisonData) =>
    apiClient.post('/playlists/comparisons', comparisonData),
  getComparisons: () => apiClient.get('/playlists/comparisons'),
  deleteComparison: (comparisonId) =>
    apiClient.delete(`/playlists/comparisons/${comparisonId}`),
};

// Helper function for handling API errors
export const handleApiError = (error, fallbackMessage = 'An error occurred') => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  } else if (error.response?.data?.error) {
    return error.response.data.error;
  } else if (error.message) {
    return error.message;
  } else {
    return fallbackMessage;
  }
};

// Helper function for retry logic
export const retryRequest = async (requestFn, maxRetries = 3, delay = 1000) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await requestFn();
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }

      console.log(`Request failed, attempt ${attempt}/${maxRetries}. Retrying in ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      delay *= 2; // Exponential backoff
    }
  }
};

export { apiClient };