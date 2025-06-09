
import { createClient } from '@supabase/supabase-js'

// Supabase configuration
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// More helpful error message if environment variables are missing
if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables:')
  console.error('VITE_SUPABASE_URL:', supabaseUrl ? '✓ Set' : '✗ Missing')
  console.error('VITE_SUPABASE_ANON_KEY:', supabaseKey ? '✓ Set' : '✗ Missing')
  console.error('Please add these in your Lovable project secrets or Supabase dashboard')
  
  throw new Error(`Missing Supabase environment variables. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your project settings.`)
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
