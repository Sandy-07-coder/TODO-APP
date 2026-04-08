/**
 * @typedef {Object} User
 * @property {string} id - User ID from Supabase Auth
 * @property {string} email - User email
 * @property {string} [user_metadata.display_name] - User display name
 * @property {number} created_at - Timestamp of account creation
 */

/**
 * @typedef {Object} AuthSession
 * @property {User} user - Current user object
 * @property {string} access_token - JWT access token
 * @property {string} refresh_token - JWT refresh token
 */

/**
 * @typedef {Object} AuthContextType
 * @property {User | null} user - Current authenticated user
 * @property {AuthSession | null} session - Current session
 * @property {boolean} isLoading - Auth state is loading
 * @property {string | null} error - Auth error message
 * @property {(email: string, password: string) => Promise<void>} signup - Sign up new user
 * @property {(email: string, password: string) => Promise<void>} login - Log in user
 * @property {() => Promise<void>} logout - Log out current user
 * @property {() => Promise<void>} checkSession - Check if user has active session
 */

export {};
