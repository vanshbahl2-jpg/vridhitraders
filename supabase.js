
// VRIDHI TRADERS - SUPABASE CONNECTION

const SUPABASE_URL =
  "https://dqbmmrdmspznuesedfex.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_nMNTPEIBZpIb1MnOQHUxyA_mnd2RYjk";

// Load Supabase client library before this file.
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
