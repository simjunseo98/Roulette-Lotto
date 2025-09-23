import { createClient } from '@supabase/supabase-js'

export const serverSupabase = createClient(
  process.env.SUPABASE_URL!,    // 서버 전용 URL
  process.env.SUPABASE_SERVICE_ROLE_KEY! // 서버 전용 key
)
    console.log("🔑 SUPABASE_URL =", process.env.SUPABASE_URL);
console.log("🔑 SUPABASE_SERVICE_ROLE_KEY exists =", !!process.env.SUPABASE_SERVICE_ROLE_KEY);