
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseKey)

// Database types
export interface VIPWaitlist {
  id?: string
  email: string
  created_at?: string
}

export interface USATripInterest {
  id?: string
  name: string
  email: string
  created_at?: string
}

export interface TasmaniaTripInterest {
  id?: string
  name: string
  email: string
  created_at?: string
}

export interface GeneralInterest {
  id?: string
  name: string
  email: string
  event_interest?: string
  created_at?: string
}
