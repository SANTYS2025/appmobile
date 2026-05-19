import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import "react-native-url-polyfill/auto";

const supabaseUrl =
  "https://cmkukrsugkyitovxazbw.supabase.co";

const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNta3VrcnN1Z2t5aXRvdnhhemJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2MDQxMzgsImV4cCI6MjA5MTE4MDEzOH0.ZIis5guv6InJOB3frjLespr2x0rIBmwQNtLEn9sRQNo";
  

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  }
);