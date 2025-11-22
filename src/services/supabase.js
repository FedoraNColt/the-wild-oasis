import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://ykietuljwfgtxwgfqhiv.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlraWV0dWxqd2ZndHh3Z2ZxaGl2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2ODU3MjEsImV4cCI6MjA3OTI2MTcyMX0.YTe0KVLD5P7N2iIiUSbJ_9Iu5aTuO1SZ8CslDsAahrI";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
