import { createClient } from '@supabase/supabase-js'

// Server-only admin client — used in API routes for inserts & updates
// This bypasses RLS and should NEVER be exposed to the browser
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)
