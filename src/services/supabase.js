import { createClient } from '@supabase/supabase-js';
import { API_ENDPOINTS, IS_PRODUCTION } from '@/constants/api.constants';

/**
 * Initialize Supabase client
 * @type {import('@supabase/supabase-js').SupabaseClient}
 */
let supabaseClient = null;

export const initSupabase = () => {
  if (!supabaseClient) {
    if (!API_ENDPOINTS.SUPABASE_URL || !API_ENDPOINTS.SUPABASE_ANON_KEY) {
      throw new Error(
        'Supabase URL and Anon Key are required. Check .env.local'
      );
    }

    supabaseClient = createClient(
      API_ENDPOINTS.SUPABASE_URL,
      API_ENDPOINTS.SUPABASE_ANON_KEY,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      }
    );

    if (!IS_PRODUCTION) {
      console.log('Supabase client initialized');
    }
  }

  return supabaseClient;
};

export const getSupabase = () => {
  if (!supabaseClient) {
    return initSupabase();
  }
  return supabaseClient;
};
