import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Missing Supabase environment variables. Please check your .env file.');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

export interface Profile {
  id: string;
  full_name: string;
  avatar_url?: string;
  role: 'seeker' | 'employer';
  phone?: string;
  city?: string;
  bio?: string;
  skills?: string[];
  onboarding_complete: boolean;
  language: string;
  updated_at?: string;
}

export interface Application {
  id: string;
  user_id: string;
  job_id: string;
  job_title: string;
  company_name: string;
  status: 'Pending' | 'Accepted' | 'Rejected';
  created_at: string;
}
