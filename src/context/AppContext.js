import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  darkMode: false,
  intern: null,
  leaderboard: [],
  referrals: [],
  donations: [],
  loading: false,
  error: null
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'LOGIN_SUCCESS':
      return { 
        ...state, 
        user: action.payload.user, 
        token: action.payload.token,
        isAuthenticated: true, 
        loading: false,
        error: null
      };
    case 'LOGOUT':
      return { 
        ...state, 
        user: null, 
        token: null,
        isAuthenticated: false, 
        intern: null,
        leaderboard: [],
        referrals: [],
        donations: []
      };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'SET_INTERN_DATA':
      return { ...state, intern: action.payload, loading: false };
    case 'SET_LEADERBOARD':
      return { ...state, leaderboard: action.payload };
    case 'SET_REFERRALS':
      return { ...state, referrals: action.payload };
    case 'SET_DONATIONS':
      return { ...state, donations: action.payload };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load dark mode preference from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode !== state.darkMode) {
      dispatch({ type: 'TOGGLE_DARK_MODE' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load user session from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');
    
    if (savedUser && savedToken) {
      try {
        const user = JSON.parse(savedUser);
        dispatch({ 
          type: 'LOGIN_SUCCESS', 
          payload: { user, token: savedToken } 
        });
      } catch (error) {
        console.error('Error loading user session:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
  }, []);

  // Save dark mode preference to localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', state.darkMode);
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  // Actions
  const login = (userData) => {
    const { user, token } = userData;
    dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token } });
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const toggleDarkMode = () => {
    dispatch({ type: 'TOGGLE_DARK_MODE' });
  };

  const setInternData = (data) => {
    dispatch({ type: 'SET_INTERN_DATA', payload: data });
  };

  const setLeaderboard = (data) => {
    dispatch({ type: 'SET_LEADERBOARD', payload: data });
  };

  const setReferrals = (data) => {
    dispatch({ type: 'SET_REFERRALS', payload: data });
  };

  const setDonations = (data) => {
    dispatch({ type: 'SET_DONATIONS', payload: data });
  };

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    login,
    logout,
    toggleDarkMode,
    setInternData,
    setLeaderboard,
    setReferrals,
    setDonations,
    setLoading,
    setError,
    clearError
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};