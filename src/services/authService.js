import { getSupabase } from './supabase';
import { AUTH_ERRORS, AUTH_API_TIMEOUT } from '@/constants/auth.constants';

/**
 * Sign up a new user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} Signup response with user and session
 */
export const signup = async (email, password) => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  } catch (error) {
    console.error('Signup error:', error);
    throw new Error(error.message || AUTH_ERRORS.UNKNOWN_ERROR);
  }
};

/**
 * Log in user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} Login response with user and session
 */
export const login = async (email, password) => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      if (
        error.message.includes('Invalid login credentials') ||
        error.message.includes('User not found')
      ) {
        throw new Error(AUTH_ERRORS.INVALID_CREDENTIALS);
      }
      throw new Error(error.message);
    }

    return data;
  } catch (error) {
    console.error('Login error:', error);
    throw new Error(error.message || AUTH_ERRORS.UNKNOWN_ERROR);
  }
};

/**
 * Log out current user
 * @returns {Promise<void>}
 */
export const logout = async () => {
  try {
    const supabase = getSupabase();
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    console.error('Logout error:', error);
    throw new Error(error.message || AUTH_ERRORS.UNKNOWN_ERROR);
  }
};

/**
 * Get current user session
 * @returns {Promise<Object|null>} Session object or null if no active session
 */
export const getSession = async () => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      throw new Error(error.message);
    }

    return data?.session || null;
  } catch (error) {
    console.error('Get session error:', error);
    return null;
  }
};

/**
 * Get current authenticated user
 * @returns {Promise<Object|null>} User object or null if not authenticated
 */
export const getCurrentUser = async () => {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase.auth.getUser();

    if (error) {
      throw new Error(error.message);
    }

    return data?.user || null;
  } catch (error) {
    console.error('Get current user error:', error);
    return null;
  }
};

/**
 * Subscribe to auth state changes
 * @param {Function} callback - Function to call when auth state changes
 * @returns {Function} Unsubscribe function
 */
export const onAuthStateChange = (callback) => {
  try {
    const supabase = getSupabase();
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(event, session);
    });
  } catch (error) {
    console.error('Auth state change subscription error:', error);
    return () => {};
  }
};
