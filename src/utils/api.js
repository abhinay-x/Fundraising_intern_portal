import axios from 'axios';

// Base URL - change this to your backend URL when deployed
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// API Methods
export const apiService = {
  // Auth
  login: (credentials) => api.post('/auth/login', credentials),
  signup: (userData) => api.post('/auth/signup', userData),

  // Intern Data
  getInternData: () => api.get('/intern'),
  updateInternData: (data) => api.put('/intern', data),

  // Leaderboard
  getLeaderboard: () => api.get('/leaderboard'),

  // Referrals
  getReferrals: () => api.get('/referrals'),
  addReferral: (referralData) => api.post('/referrals', referralData),

  // Donations
  getDonations: () => api.get('/donations'),
  addDonation: (donationData) => api.post('/donations', donationData),
};

// Mock API calls for development (when backend is not available)
export const mockApiService = {
  getInternData: async () => {
    try {
      const response = await apiService.getInternData();
      return response.data;
    } catch (error) {
      // Fallback to mock data if API fails
      return {
        name: "Abhinay Chary",
        referralCode: "abhinay2025",
        totalDonations: 5000,
        donationGoal: 10000,
        rewardsUnlocked: ["Bronze Badge", "Silver Badge"],
        progressPercent: 50,
        profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        email: "abhinay.chary@example.com",
        joinedDate: "2025-01-15",
        department: "Fundraising",
        currentStreak: 7,
        totalReferrals: 3,
        nextReward: "Gold Badge",
        nextRewardTarget: 7500,
        badge: "silver",
        rank: 2,
        referrals: 3
      };
    }
  },
  
  getLeaderboard: async () => {
    try {
      const response = await apiService.getLeaderboard();
      return response.data;
    } catch (error) {
      // Fallback to mock data if API fails
      return [
        { rank: 1, name: "Ravi Kumar", donations: 8000, badge: "Gold" },
        { rank: 2, name: "Abhinay Chary", donations: 5000, badge: "Silver" },
        { rank: 3, name: "Sneha Reddy", donations: 4000, badge: "Bronze" },
        { rank: 4, name: "Arjun Singh", donations: 3500, badge: "Bronze" },
        { rank: 5, name: "Priya Sharma", donations: 3200, badge: "Bronze" }
      ];
    }
  },
  
  getReferrals: async () => {
    try {
      const response = await apiService.getReferrals();
      return response.data;
    } catch (error) {
      // Fallback to mock data if API fails
      return [
        { id: 1, name: "John Doe", status: "active", donationsRaised: 1200 },
        { id: 2, name: "Jane Smith", status: "active", donationsRaised: 850 },
        { id: 3, name: "Michael Rao", status: "active", donationsRaised: 2100 },
        { id: 4, name: "Sarah Wilson", status: "pending", donationsRaised: 0 }
      ];
    }
  },
  
  getDonations: async () => {
    try {
      const response = await apiService.getDonations();
      return response.data;
    } catch (error) {
      // Fallback to mock data if API fails
      return [
        { date: "2025-07-20", amount: 500, donors: 2 },
        { date: "2025-07-21", amount: 750, donors: 3 },
        { date: "2025-07-22", amount: 1200, donors: 4 },
        { date: "2025-07-23", amount: 900, donors: 3 },
        { date: "2025-07-24", amount: 1500, donors: 6 }
      ];
    }
  }
};

// Utility function for API delays (for demo purposes)
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export default api;