export const API_ENDPOINTS = {
  SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
  SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
};

export const API_TIMEOUT = parseInt(
  import.meta.env.VITE_API_TIMEOUT || '5000'
);

export const APP_ENV = import.meta.env.VITE_APP_ENV || 'development';

export const IS_PRODUCTION = APP_ENV === 'production';
export const IS_DEVELOPMENT = APP_ENV === 'development';
