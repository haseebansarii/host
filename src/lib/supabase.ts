
import { createClient } from '@supabase/supabase-js'

// Supabase configuration
const supabaseUrl = 'https://nfqsauqbygdrwswfzqjz.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5mcXNhdXFieWdkcndzd2Z6cWp6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDk0NDUxODAsImV4cCI6MjA2NTAyMTE4MH0.9Yt6FG81460IxtoJyUZfvsOjB9fHWQHhO3y6w899L3E'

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
