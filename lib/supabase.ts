import { createClient } from '@supabase/supabase-js'

// Browser / public client — used for polling verification status on the /verify page
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
