# 🚀 FundRaise Portal Backend

Simple Express.js backend API for the FundRaise Portal with static JSON data.

## 📋 Features

- ✅ Intern profile data with referral code
- ✅ Total donations and progress tracking
- ✅ Rewards and badges system
- ✅ Leaderboard with rankings
- ✅ Referral friends management
- ✅ Donations chart data for analytics

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the server:**
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## 📊 API Endpoints

| Endpoint | Method | Description | Response |
|----------|--------|-------------|----------|
| `/` | GET | Health check | API status |
| `/api/intern` | GET | Intern profile data | Name, code, donations, rewards |
| `/api/leaderboard` | GET | Top performers | Ranked list of interns |
| `/api/referrals` | GET | Referred friends | List of referrals |
| `/api/donations` | GET | Donations chart data | Date-wise donations |

## 🔧 API Response Format

All endpoints return data in this format:
```json
{
  "status": "success",
  "data": { ... }
}
```

## 📈 Example Responses

### GET /api/intern
```json
{
  "status": "success",
  "data": {
    "name": "Abhinay Chary",
    "referralCode": "abhinay2025",
    "totalDonations": 5000,
    "donationGoal": 10000,
    "rewardsUnlocked": ["Bronze Badge", "Silver Badge"],
    "progressPercent": 50,
    "badge": "silver",
    "rank": 2
  }
}
```

### GET /api/leaderboard
```json
{
  "status": "success",
  "data": [
    { "rank": 1, "name": "Ravi Kumar", "donations": 8000, "badge": "Gold" },
    { "rank": 2, "name": "Abhinay Chary", "donations": 5000, "badge": "Silver" }
  ]
}
```

### GET /api/referrals
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "status": "active",
      "donationsRaised": 1200
    }
  ]
}
```

### GET /api/donations
```json
{
  "status": "success",
  "data": [
    {
      "date": "2025-07-20",
      "amount": 500,
      "donors": 2,
      "campaigns": ["Education Drive", "Healthcare Support"]
    }
  ]
}
```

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

## 📁 Project Structure
```
backend/
├── index.js              # Main server file
├── data/
│   ├── intern.json        # Intern profile data
│   ├── leaderboard.json   # Leaderboard rankings
│   ├── referrals.json     # Referral friends list
│   └── donations.json     # Chart data for donations
├── package.json           # Dependencies
└── README.md             # This file
```

## 🔥 Frontend Integration

Your backend is now ready to be consumed by the React frontend. Update your frontend API service to use the real backend instead of mock data:

```javascript
// In src/utils/api.js
const API_BASE_URL = 'http://localhost:5000/api';

export const apiService = {
  getInternData: () => fetch(`${API_BASE_URL}/intern`).then(res => res.json()),
  getLeaderboard: () => fetch(`${API_BASE_URL}/leaderboard`).then(res => res.json()),
  getReferrals: () => fetch(`${API_BASE_URL}/referrals`).then(res => res.json()),
  getDonations: () => fetch(`${API_BASE_URL}/donations`).then(res => res.json()),
};
```

## 🛠️ Development

### Available Scripts
- `npm start` - Start the server in production mode
- `npm run dev` - Start the server in development mode with auto-restart
- `npm test` - Run tests (placeholder)

### Environment Variables
- `PORT` - Server port (default: 5000)

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Environment Variables
```bash
PORT=5000 npm start
```

## 🔧 Error Handling

The API includes comprehensive error handling:
- 404 for non-existent routes
- 500 for server errors
- CORS enabled for frontend integration
- JSON error responses

## 📝 License

This project is licensed under the MIT License.

---

**Ready to power your FundRaise Portal! 🎉** 