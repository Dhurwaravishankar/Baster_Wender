import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://yafdqkuvmloswbbymnuu.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlhZmRxa3V2bWxvc3diYnltbnV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM4Njc0MzIsImV4cCI6MjA2OTQ0MzQzMn0.LaFmRexB-VG0VfrP897xQpsvPJzFb-AhxHI5-n_7JqU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Profile = {
  id: string
  full_name: string
  phone: string
  profile_picture?: string
  created_at: string
}