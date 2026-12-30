import { createClient } from '@supabase/supabase-js'

// Supabase is used for sign-in only. All data goes through the Go API.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
