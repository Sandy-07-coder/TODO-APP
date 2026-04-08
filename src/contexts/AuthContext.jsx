import React, { createContext, useEffect, useReducer, useCallback } from 'react';
import {
  signup,
  login,
  logout,
  getSession,
  getCurrentUser,
  onAuthStateChange,
} from '@/services/authService';

/**
 * @type {React.Context<import('@/types/auth.types').AuthContextType>}
 */
export const AuthContext = createContext();

const initialState = {
  user: null,
  session: null,
  isLoading: true,
  error: null,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload, isLoading: false };
    case 'SET_SESSION':
      return { ...state, session: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check session on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const session = await getSession();
        const user = await getCurrentUser();

        if (session && user) {
          dispatch({ type: 'SET_SESSION', payload: session });
          dispatch({ type: 'SET_USER', payload: user });
        } else {
          dispatch({ type: 'SET_LOADING', payload: false });
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    initAuth();

    // Subscribe to auth changes
    const { data } = onAuthStateChange((event, session) => {
      if (session?.user) {
        dispatch({ type: 'SET_USER', payload: session.user });
        dispatch({ type: 'SET_SESSION', payload: session });
      } else {
        dispatch({ type: 'SET_USER', payload: null });
        dispatch({ type: 'SET_SESSION', payload: null });
      }
    });

    return () => {
      data?.subscription?.unsubscribe?.();
    };
  }, []);

  const handleSignup = useCallback(async (email, password) => {
    try {
      dispatch({ type: 'SET_ERROR', payload: null });
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await signup(email, password);

      if (response?.user) {
        dispatch({ type: 'SET_USER', payload: response.user });
      }

      dispatch({ type: 'SET_LOADING', payload: false });
      return response;
    } catch (error) {
      const errorMessage = error.message || 'Signup failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      dispatch({ type: 'SET_LOADING', payload: false });
      throw error;
    }
  }, []);

  const handleLogin = useCallback(async (email, password) => {
    try {
      dispatch({ type: 'SET_ERROR', payload: null });
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await login(email, password);

      if (response?.user && response?.session) {
        dispatch({ type: 'SET_USER', payload: response.user });
        dispatch({ type: 'SET_SESSION', payload: response.session });
      }

      dispatch({ type: 'SET_LOADING', payload: false });
      return response;
    } catch (error) {
      const errorMessage = error.message || 'Login failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      dispatch({ type: 'SET_LOADING', payload: false });
      throw error;
    }
  }, []);

  const handleLogout = useCallback(async () => {
    try {
      dispatch({ type: 'SET_ERROR', payload: null });
      dispatch({ type: 'SET_LOADING', payload: true });
      await logout();

      dispatch({ type: 'SET_USER', payload: null });
      dispatch({ type: 'SET_SESSION', payload: null });
      dispatch({ type: 'SET_LOADING', payload: false });
    } catch (error) {
      const errorMessage = error.message || 'Logout failed';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      dispatch({ type: 'SET_LOADING', payload: false });
      throw error;
    }
  }, []);

  const checkSession = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const session = await getSession();
      const user = await getCurrentUser();

      if (session && user) {
        dispatch({ type: 'SET_SESSION', payload: session });
        dispatch({ type: 'SET_USER', payload: user });
      } else {
        dispatch({ type: 'SET_USER', payload: null });
        dispatch({ type: 'SET_SESSION', payload: null });
      }
    } catch (error) {
      console.error('Check session error:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const value = {
    ...state,
    signup: handleSignup,
    login: handleLogin,
    logout: handleLogout,
    checkSession,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};
