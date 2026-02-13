import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Check if environment variables are properly configured
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️  Supabase environment variables not configured. Please create a .env.local file with NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY');
  console.warn('📋 Use .env.local.example as a template');
}

// Create Supabase client with error handling
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : {
      // Mock client for development when Supabase isn't configured
      from: (table: string) => ({
        select: (columns?: string) => ({
          eq: (column: string, value: any) => ({
            order: (column: string, options?: { ascending: boolean }) => Promise.resolve({ data: [], error: null }),
          }),
          in: (column: string, values: any[]) => Promise.resolve({ data: [], error: null }),
        }),
        insert: (data: any) => ({
          select: () => Promise.resolve({ data: [], error: null }),
          single: () => Promise.resolve({ data: [], error: null }),
        }),
        update: (data: any) => ({
          eq: (column: string, value: any) => ({
            select: () => ({
              single: () => Promise.resolve({ data: [], error: null }),
            }),
          }),
        }),
        delete: () => ({
          eq: (column: string, value: any) => Promise.resolve({ data: [], error: null }),
        }),
      }),
      channel: (name: string) => ({
        on: (type: string, filter: any, callback: (payload: any) => void) => ({
          subscribe: (callback?: (status: string, err?: any) => void) => {},
        }),
        subscribe: (callback?: (status: string, err?: any) => void) => {},
        unsubscribe: () => {},
      }),
      removeChannel: (channel: any) => {},
    };

export type WishlistItem = {
  id: string;
  space_id: string;
  category_id: string | null;
  name: string;
  image_path: string | null;
  pinterest_url: string | null;
  link: string | null;
  estimated_price: number | null;
  target_amount: number | null;
  current_amount: number;
  status: 'pending' | 'purchased' | 'canceled';
  notes: string | null;
  created_by: string;
  created_at: string;
};

export type WishlistCategory = {
  id: string;
  space_id: string;
  name: string;
  sort_order: number;
};

export type WishlistContribution = {
  id: string;
  space_id: string;
  item_id: string;
  contributor_id: string;
  amount: number;
  created_at: string;
};
