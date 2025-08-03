# FundRaise Portal 🚀

A modern, responsive fundraising platform built with React frontend and Express.js backend that helps interns and students raise funds for their projects. The platform features a comprehensive dashboard, leaderboard system, referral program, and rewards system to gamify the fundraising experience.

## ✨ Features

### 🏠 Dashboard
- **Real-time Progress Tracking**: Visual progress bars and statistics
- **Donation Analytics**: Charts showing donation trends over time
- **Goal Management**: Set and track fundraising goals
- **Badge System**: Earn badges based on fundraising milestones
- **Quick Stats**: Overview of total raised, monthly progress, and remaining goals

### 🏆 Leaderboard
- **Competitive Rankings**: See how you rank among other fundraisers
- **Search & Filter**: Find specific interns or filter by performance
- **Achievement Badges**: Visual representation of different achievement levels
- **Progress Indicators**: Track progress to next milestones

### 👥 Referral Program
- **Referral Code System**: Unique codes for each user
- **Earnings Tracking**: 5% bonus on referred users' donations
- **Status Management**: Track active, pending, and inactive referrals
- **Sharing Tools**: Easy sharing via social media and direct links

### 🎁 Rewards & Achievements
- **Badge System**: Bronze, Silver, Gold, and Platinum badges
- **Achievement Unlocks**: Special achievements for milestones
- **Reward Tiers**: Digital certificates, merchandise, vouchers, and more
- **Progress Tracking**: Visual progress bars for each reward

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark Mode Support**: Toggle between light and dark themes
- **Smooth Animations**: Engaging user experience with smooth transitions
- **Accessibility**: Built with accessibility best practices

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and context
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Recharts** - Data visualization charts
- **Context API** - State management

### Backend
- **Express.js** - Fast, unopinionated web framework
- **CORS** - Cross-origin resource sharing
- **Node.js** - JavaScript runtime
- **JSON Data** - Static data storage

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/fundraising-portal.git
cd fundraising-portal
```

### 2. Backend Setup

First, set up the backend API:

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the backend server
npm run dev
```

The backend will start on `http://localhost:5000`

### 3. Frontend Setup

In a new terminal window, set up the frontend:

```bash
# Navigate back to project root
cd ..

# Install frontend dependencies
npm install

# Start the frontend development server
npm start
```

The frontend will start on `http://localhost:3000`

### 4. Access the Application

- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000`
- **Default Login**: Use the mock login credentials
  - Email: `admin@test.com`
  - Password: `password`

## 📁 Project Structure

```
fundraising/
├── backend/                # Backend API
│   ├── data/              # JSON data files
│   │   ├── intern.json    # Intern profile data
│   │   ├── leaderboard.json # Leaderboard rankings
│   │   ├── referrals.json # Referral data
│   │   └── donations.json # Donation history
│   ├── index.js           # Express server
│   ├── package.json       # Backend dependencies
│   └── README.md         # Backend documentation
├── public/                # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── Dashboard.js   # Main dashboard component
│   │   ├── Leaderboard.js # Leaderboard component
│   │   ├── Referrals.js   # Referral program component
│   │   ├── Rewards.js     # Rewards & achievements component
│   │   ├── Login.js       # Authentication component
│   │   └── Navbar.js      # Navigation component
│   ├── context/           # React Context
│   │   └── AppContext.js  # Global state management
│   ├── utils/             # Utility functions
│   │   └── api.js         # API service and backend integration
│   ├── App.js             # Main app component
│   └── index.js           # Entry point
├── package.json           # Frontend dependencies and scripts
└── README.md             # This file
```

## 🔌 API Endpoints

The backend provides the following REST API endpoints:

| Endpoint | Method | Description | Response |
|----------|--------|-------------|----------|
| `/` | GET | Health check | API status |
| `/api/intern` | GET | Intern profile data | Name, code, donations, rewards |
| `/api/leaderboard` | GET | Top performers | Ranked list of interns |
| `/api/referrals` | GET | Referred friends | List of referrals |
| `/api/donations` | GET | Donations chart data | Date-wise donations |

### Example API Response

```json
{
  "status": "success",
  "data": {
    "name": "Abhinay Chary",
    "referralCode": "abhinay2025",
    "totalDonations": 5000,
    "donationGoal": 10000,
    "rewardsUnlocked": ["Bronze Badge", "Silver Badge"],
    "progressPercent": 50
  }
}
```

## 🎯 Key Components

### Frontend Components

#### Dashboard
- Real-time fundraising statistics
- Progress visualization
- Donation trend charts
- Goal tracking and badges

#### Leaderboard
- Competitive rankings
- Search and filter functionality
- Achievement badges display
- Progress indicators

#### Referrals
- Referral code management
- Earnings tracking
- Status monitoring
- Sharing tools

#### Rewards
- Badge system
- Achievement unlocks
- Reward tiers
- Progress tracking

### Backend Features

#### API Server
- Express.js REST API
- CORS enabled for frontend integration
- JSON data storage
- Error handling and validation

#### Data Management
- Static JSON data files
- Structured data format
- Easy to modify and extend
- Version controlled data

## 🔧 Available Scripts

### Frontend Scripts
- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

### Backend Scripts
- `npm start` - Start the server in production mode
- `npm run dev` - Start the server in development mode with auto-restart
- `npm test` - Run tests (placeholder)

## 🌟 Features in Detail

### Backend Integration
The frontend seamlessly integrates with the backend API:
- Real-time data fetching
- Error handling and fallbacks
- Loading states and user feedback
- CORS-enabled communication

### Mock Data System
The application uses a comprehensive mock data system that simulates real API responses, including:
- User profiles with donation history
- Leaderboard rankings
- Referral relationships
- Achievement progress

### Responsive Design
Built with mobile-first approach using Tailwind CSS:
- Responsive grid layouts
- Adaptive navigation
- Touch-friendly interfaces
- Optimized for all screen sizes

### State Management
Uses React Context with useReducer for:
- Global state management
- User authentication
- Dark mode preferences
- Loading states

## 🚀 Testing the API

### Using curl
```bash
# Health check
curl http://localhost:5000/

# Get intern data
curl http://localhost:5000/api/intern

# Get leaderboard
curl http://localhost:5000/api/leaderboard

# Get referrals
curl http://localhost:5000/api/referrals

# Get donations
curl http://localhost:5000/api/donations
```

### Using browser
- Health check: `http://localhost:5000/`
- Intern data: `http://localhost:5000/api/intern`
- Leaderboard: `http://localhost:5000/api/leaderboard`
- Referrals: `http://localhost:5000/api/referrals`
- Donations: `http://localhost:5000/api/donations`

## 🛠️ Development

### Environment Variables

#### Frontend
- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:5000/api)

#### Backend
- `PORT` - Server port (default: 5000)

### Development Workflow

1. **Start Backend**: `cd backend && npm run dev`
2. **Start Frontend**: `npm start` (in project root)
3. **Access Application**: Open `http://localhost:3000`
4. **API Testing**: Use the provided endpoints or browser

## 🚀 Deployment

### Frontend Deployment
```bash
npm run build
```
The build folder can be deployed to any static hosting service.

### Backend Deployment
```bash
cd backend
npm start
```
The backend can be deployed to any Node.js hosting platform.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Create React App](https://create-react-app.dev/)
- Backend powered by [Express.js](https://expressjs.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide React](https://lucide.dev/)
- Charts powered by [Recharts](https://recharts.org/)

---

**Ready to power your FundRaise Portal! 🎉**
