/**
 * Application Configuration
 * Centralized configuration for environment variables
 */

const DEFAULT_SUPABASE_URL = 'https://dorznjnsnxgkklgaxgql.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_ykhC7os3i3BRIOfEi6zA9Q_XM3MdZRW';
const DEFAULT_BACKEND_URL = 'https://api.pandapath.in';

/**
 * Supabase project URL (public)
 * Set via NEXT_PUBLIC_SUPABASE_URL environment variable
 */
export const SUPABASE_URL = (
  process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_SUPABASE_URL
).replace(/\/+$/, '');

/**
 * Supabase publishable/anon key (safe for browser with strict RLS policies)
 * Set via NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable
 */
export const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || DEFAULT_SUPABASE_PUBLISHABLE_KEY;

/**
 * Legacy Backend API URL (optional)
 * Set via NEXT_PUBLIC_BACKEND_URL environment variable
 */
export const BACKEND_URL = (
  process.env.NEXT_PUBLIC_BACKEND_URL || DEFAULT_BACKEND_URL
).replace(/\/+$/, '');

