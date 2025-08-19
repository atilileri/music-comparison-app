# Music Comparison App

A full-stack web application that allows users to connect their Spotify and YouTube Music accounts to compare playlists, find common tracks, and analyze their music preferences across platforms.

## Features

- **OAuth Authentication**: Secure login with Spotify and YouTube Music
- **Playlist Comparison**: Side-by-side comparison of playlists from both platforms
- **Track Analysis**: Find common tracks and unique songs in each platform
- **Export Results**: Save comparison results and create unified playlists
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Updates**: Live synchronization of playlist changes

## Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **Material-UI (MUI)** - Component library for consistent design
- **React Router** - Client-side routing
- **Axios** - HTTP client for API requests
- **Styled Components** - CSS-in-JS styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Passport.js** - OAuth authentication middleware
- **JWT** - Token-based authentication
- **Sequelize** - PostgreSQL ORM
- **Helmet** - Security middleware

### Database
- **PostgreSQL** - Relational database for user data and playlists

### APIs
- **Spotify Web API** - Access user playlists and track data
- **YouTube Data API v3** - Access YouTube Music playlists and data

### Deployment
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## Prerequisites

Before running this application, make sure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** (v13 or higher)
- **Docker** and **Docker Compose** (for containerized deployment)

### API Credentials

You'll need to obtain API credentials from:

1. **Spotify Developer Dashboard**: https://developer.spotify.com/dashboard
2. **Google Cloud Console**: https://console.cloud.google.com/

## Quick Start

### 1. Clone the Repository

\`\`\`bash
git clone https://github.com/yourusername/music-comparison-app.git
cd music-comparison-app
\`\`\`

### 2. Install Dependencies

\`\`\`bash
# Install root dependencies
npm run install-deps
\`\`\`

### 3. Environment Setup

Copy the environment template and fill in your credentials:

\`\`\`bash
cp .env.example .env
\`\`\`

Edit the `.env` file with your actual values:

\`\`\`env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=music_comparison
DB_USER=your_db_user
DB_PASSWORD=your_db_password

# JWT
JWT_SECRET=your-super-secret-jwt-key-here

# Spotify API
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
SPOTIFY_REDIRECT_URI=http://127.0.0.1:5000/auth/spotify/callback

# Google/YouTube API
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:5000/auth/youtube/callback
\`\`\`

### 4. Database Setup

Create a PostgreSQL database:

\`\`\`sql
CREATE DATABASE music_comparison;
CREATE USER musicapp WITH ENCRYPTED PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE music_comparison TO musicapp;
\`\`\`

### 5. Run the Application

#### Development Mode

\`\`\`bash
# Start both frontend and backend
npm run dev
\`\`\`

This will start:
- Backend API on http://localhost:5000
- Frontend React app on http://localhost:3000

#### Production Mode with Docker

\`\`\`bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
\`\`\`

## API Endpoints

### Authentication
- `GET /api/auth/spotify` - Initiate Spotify OAuth
- `GET /api/auth/youtube` - Initiate YouTube OAuth
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Spotify Integration
- `GET /api/spotify/playlists` - Get user's Spotify playlists
- `GET /api/spotify/playlists/:id/tracks` - Get tracks from a playlist
- `GET /api/spotify/search` - Search Spotify tracks

### YouTube Music Integration
- `GET /api/youtube/playlists` - Get user's YouTube Music playlists
- `GET /api/youtube/playlists/:id/tracks` - Get tracks from a playlist
- `GET /api/youtube/search` - Search YouTube Music tracks

### Playlist Comparison
- `POST /api/playlists/compare` - Compare two playlists
- `GET /api/playlists/comparisons` - Get saved comparisons
- `DELETE /api/playlists/comparisons/:id` - Delete a comparison

## Development

### Project Structure

\`\`\`
music-comparison-app/
├── backend/                 # Express.js API
│   ├── src/
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── models/         # Database models
│   │   ├── middleware/     # Custom middleware
│   │   └── config/         # Configuration files
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API clients
│   │   ├── utils/          # Helper functions
│   │   └── App.jsx         # Main app component
│   └── package.json
├── docker-compose.yml      # Docker configuration
└── README.md
\`\`\`

### Running Tests

\`\`\`bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test
\`\`\`

### Code Style

This project uses ESLint and Prettier for code formatting:

\`\`\`bash
# Lint code
npm run lint

# Format code
npm run format
\`\`\`

## Deployment

### Docker Deployment

1. Build the production images:

\`\`\`bash
docker-compose -f docker-compose.yml build
\`\`\`

2. Start the production environment:

\`\`\`bash
docker-compose -f docker-compose.yml --profile production up -d
\`\`\`

### Environment Variables

Make sure to set these environment variables in production:

- `NODE_ENV=production`
- `JWT_SECRET` - Strong secret key
- `SESSION_SECRET` - Strong session secret
- Database credentials
- OAuth API credentials

## Security Considerations

- All API tokens are stored securely with encryption
- HTTPS is enforced in production
- Rate limiting is implemented on API endpoints
- CORS is configured for specific origins
- SQL injection protection via Sequelize ORM
- XSS protection with Helmet middleware

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/yourusername/music-comparison-app/issues) page
2. Create a new issue with detailed information
3. Contact the maintainers

## Acknowledgments

- [Spotify Web API](https://developer.spotify.com/documentation/web-api/)
- [YouTube Data API](https://developers.google.com/youtube/v3)
- [Material-UI](https://mui.com/)
- [Express.js](https://expressjs.com/)
- [React](https://reactjs.org/)