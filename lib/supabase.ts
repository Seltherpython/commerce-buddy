
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!

// Ensure variables are present to avoid runtime errors, though '!' asserts they are.
if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase environment variables are missing. Auth and DB features will fail.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
