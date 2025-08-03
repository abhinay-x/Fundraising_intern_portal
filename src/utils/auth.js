// Authentication service for FundRaise Portal

// Mock user database for demo purposes
const mockUsers = [
  {
    id: 1,
    name: 'Abhinay Chary',
    email: 'admin@test.com',
    password: 'password', // In real app, this would be hashed
    role: 'intern',
    referralCode: 'abhinay2025',
    joinedDate: '2025-01-15',
    department: 'Fundraising'
  },
  {
    id: 2,
    name: 'Demo User',
    email: 'demo@test.com',
    password: 'demo123',
    role: 'intern',
    referralCode: 'demo2025',
    joinedDate: '2025-01-20',
    department: 'Marketing'
  }
];

// Generate a mock JWT token
const generateToken = (user) => {
  const payload = {
    userId: user.id,
    email: user.email,
    role: user.role,
    iat: Date.now(),
    exp: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
  };
  
  // In a real app, this would be signed with a secret key
  return btoa(JSON.stringify(payload));
};

// Validate token
const validateToken = (token) => {
  try {
    const payload = JSON.parse(atob(token));
    return payload.exp > Date.now();
  } catch (error) {
    return false;
  }
};

// Authentication service
export const authService = {
  // Login user
  login: async (credentials) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const { email, password } = credentials;
      
      // Find user in mock database
      const user = mockUsers.find(u => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Invalid email or password');
      }
      
      // Generate token
      const token = generateToken(user);
      
      // Return user data without password
      const { password: _, ...userData } = user;
      
      return {
        user: userData,
        token
      };
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  },

  // Register new user
  register: async (userData) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const { name, email, password } = userData;
      
      // Check if user already exists
      const existingUser = mockUsers.find(u => u.email === email);
      if (existingUser) {
        throw new Error('User with this email already exists');
      }
      
      // Create new user
      const newUser = {
        id: mockUsers.length + 1,
        name,
        email,
        password,
        role: 'intern',
        referralCode: `${name.toLowerCase().replace(/\s+/g, '')}${Date.now().toString().slice(-4)}`,
        joinedDate: new Date().toISOString().split('T')[0],
        department: 'Fundraising'
      };
      
      // Add to mock database
      mockUsers.push(newUser);
      
      // Generate token
      const token = generateToken(newUser);
      
      // Return user data without password
      const { password: _, ...userDataWithoutPassword } = newUser;
      
      return {
        user: userDataWithoutPassword,
        token
      };
    } catch (error) {
      throw new Error(error.message || 'Registration failed');
    }
  },

  // Validate current token
  validateToken: (token) => {
    return validateToken(token);
  },

  // Get current user from token
  getCurrentUser: (token) => {
    try {
      const payload = JSON.parse(atob(token));
      const user = mockUsers.find(u => u.id === payload.userId);
      if (user) {
        const { password: _, ...userData } = user;
        return userData;
      }
      return null;
    } catch (error) {
      return null;
    }
  },

  // Refresh token
  refreshToken: async (currentToken) => {
    try {
      const user = authService.getCurrentUser(currentToken);
      if (!user) {
        throw new Error('Invalid token');
      }
      
      const newToken = generateToken(user);
      return {
        user,
        token: newToken
      };
    } catch (error) {
      throw new Error('Token refresh failed');
    }
  },

  // Logout
  logout: () => {
    // Clear local storage
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    return Promise.resolve();
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    return token && validateToken(token);
  },

  // Get stored user
  getStoredUser: () => {
    try {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      return null;
    }
  },

  // Get stored token
  getStoredToken: () => {
    return localStorage.getItem('token');
  }
};

// API interceptor to add auth token to requests
export const setupAuthInterceptor = () => {
  // Add request interceptor to include auth token
  const originalFetch = window.fetch;
  
  window.fetch = async (url, options = {}) => {
    const token = authService.getStoredToken();
    
    if (token && validateToken(token)) {
      options.headers = {
        ...options.headers,
        'Authorization': `Bearer ${token}`
      };
    }
    
    return originalFetch(url, options);
  };
};

// Initialize auth interceptor
setupAuthInterceptor(); 