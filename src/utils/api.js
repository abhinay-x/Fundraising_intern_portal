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
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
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
  getInternData: (internId) => api.get(`/intern/${internId}`),
  updateInternData: (internId, data) => api.put(`/intern/${internId}`, data),

  // Leaderboard
  getLeaderboard: () => api.get('/leaderboard'),

  // Referrals
  getReferrals: (internId) => api.get(`/referrals/${internId}`),
  addReferral: (internId, referralData) => api.post(`/referrals/${internId}`, referralData),

  // Donations
  getDonations: (internId) => api.get(`/donations/${internId}`),
  addDonation: (internId, donationData) => api.post(`/donations/${internId}`, donationData),
};

// Dummy data for development (when backend is not available)
export const dummyData = {
  intern: {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    referralCode: "RAHUL2024",
    totalDonations: 7500,
    donationGoal: 10000,
    joinedDate: "2024-01-15",
    badge: "gold",
    rank: 3
  },
  
  leaderboard: [
    { id: 1, name: "Priya Singh", donations: 12500, badge: "platinum", rank: 1 },
    { id: 2, name: "Amit Kumar", donations: 9800, badge: "gold", rank: 2 },
    { id: 3, name: "Rahul Sharma", donations: 7500, badge: "gold", rank: 3 },
    { id: 4, name: "Sneha Patel", donations: 6200, badge: "silver", rank: 4 },
    { id: 5, name: "Vikash Gupta", donations: 4500, badge: "silver", rank: 5 },
    { id: 6, name: "Anita Roy", donations: 3200, badge: "bronze", rank: 6 },
    { id: 7, name: "Rohit Verma", donations: 2800, badge: "bronze", rank: 7 },
    { id: 8, name: "Kavya Mehta", donations: 1500, badge: "bronze", rank: 8 }
  ],
  
  referrals: [
    { id: 1, name: "Siddharth Jain", joinedDate: "2024-02-01", donations: 1200, status: "active" },
    { id: 2, name: "Meera Gupta", joinedDate: "2024-02-15", donations: 800, status: "active" },
    { id: 3, name: "Arjun Singh", joinedDate: "2024-03-01", donations: 500, status: "active" },
    { id: 4, name: "Pooja Sharma", joinedDate: "2024-03-10", donations: 0, status: "pending" }
  ],
  
  donations: [
    { date: "2024-01-15", amount: 500 },
    { date: "2024-01-22", amount: 800 },
    { date: "2024-02-05", amount: 1200 },
    { date: "2024-02-18", amount: 600 },
    { date: "2024-03-02", amount: 900 },
    { date: "2024-03-15", amount: 1100 },
    { date: "2024-03-28", amount: 700 },
    { date: "2024-04-10", amount: 1300 },
    { date: "2024-04-22", amount: 400 }
  ]
};

// Helper function to simulate API delay
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API calls (use when backend is not ready)
export const mockApiService = {
  login: async (credentials) => {
    await delay(1000);
    if (credentials.email === "admin@test.com" && credentials.password === "password") {
      return { 
        user: { id: 1, name: "Test User", email: credentials.email }, 
        token: "mock-jwt-token" 
      };
    }
    throw new Error("Invalid credentials");
  },
  
  getInternData: async () => {
    await delay(800);
    return dummyData.intern;
  },
  
  getLeaderboard: async () => {
    await delay(600);
    return dummyData.leaderboard;
  },
  
  getReferrals: async () => {
    await delay(500);
    return dummyData.referrals;
  },
  
  getDonations: async () => {
    await delay(400);
    return dummyData.donations;
  }
};

export default api;