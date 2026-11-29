import { createClient } from '@supabase/supabase-js'

// Fallbacks only stop the build from crashing; the real values come from Vercel env vars.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key',
)
