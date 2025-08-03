# FundRaise Portal 🚀

A modern, responsive fundraising platform built with React that helps interns and students raise funds for their projects. The platform features a comprehensive dashboard, leaderboard system, referral program, and rewards system to gamify the fundraising experience.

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

- **Frontend**: React 18, React Router, Context API
- **Styling**: Tailwind CSS, Lucide React Icons
- **Charts**: Recharts for data visualization
- **State Management**: React Context with useReducer
- **Build Tool**: Create React App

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

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Start the Development Server

```bash
npm start
# or
yarn start
```

The application will open in your browser at `http://localhost:3000`.

### 4. Access the Application

- **Default Login**: Use the mock login credentials
  - Email: `admin@test.com`
  - Password: `password`

## 📁 Project Structure

```
fundraising/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Dashboard.js    # Main dashboard component
│   │   ├── Leaderboard.js  # Leaderboard component
│   │   ├── Referrals.js    # Referral program component
│   │   ├── Rewards.js      # Rewards & achievements component
│   │   ├── Login.js        # Authentication component
│   │   └── Navbar.js       # Navigation component
│   ├── context/            # React Context
│   │   └── AppContext.js   # Global state management
│   ├── utils/              # Utility functions
│   │   └── api.js          # API service and mock data
│   ├── App.js              # Main app component
│   └── index.js            # Entry point
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## 🎯 Key Components

### Dashboard
- Real-time fundraising statistics
- Progress visualization
- Donation trend charts
- Goal tracking and badges

### Leaderboard
- Competitive rankings
- Search and filter functionality
- Achievement badges display
- Progress indicators

### Referrals
- Referral code management
- Earnings tracking
- Status monitoring
- Sharing tools

### Rewards
- Badge system
- Achievement unlocks
- Reward tiers
- Progress tracking

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🌟 Features in Detail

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
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide React](https://lucide.dev/)
- Charts powered by [Recharts](https://recharts.org/)

---

**Happy Fundraising! 🎉**
