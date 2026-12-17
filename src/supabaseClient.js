import { createClient } from "@supabase/supabase-js";

// Public (anon) key only — safe to ship to the browser. Actual permission
// to write to Storage comes from the short-lived signed-upload token the
// backend mints per upload (see src/utils/uploadMedia.js), not from this
// key alone.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Supabase is not configured on the frontend: set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Frontend/.env.local"
  );
}

export const supabase = createClient(supabaseUrl || "", supabaseAnonKey || "");
