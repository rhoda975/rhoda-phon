import { createClient } from '@supabase/supabase-js'

// >>> REPLACE <<< put your keys in .env (see .env.example). Without keys the site still works in demo mode.
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = url && key ? createClient(url, key) : null
