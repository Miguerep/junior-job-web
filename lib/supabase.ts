import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Check if credentials exist. If not, we will print a warning and fall back gracefully in our data functions.
export const isSupabaseConfigured = !!(supabaseUrl && supabaseUrl !== "https://your-project-id.supabase.co" && supabaseAnonKey && supabaseAnonKey !== "your-supabase-anon-key-here");

if (!isSupabaseConfigured) {
  if (typeof window === "undefined") {
    console.warn(
      "\x1b[33m%s\x1b[0m",
      "⚠️ WARNING: Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env.local file. Falling back to local static mock data."
    );
  } else {
    console.warn(
      "⚠️ WARNING: Supabase is not configured. Falling back to local static mock data."
    );
  }
}

// Initializing the Supabase client.
// If not configured, we pass empty strings to avoid crashing on startup.
export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl! : "https://placeholder.supabase.co",
  isSupabaseConfigured ? supabaseAnonKey! : "placeholder-key"
);
