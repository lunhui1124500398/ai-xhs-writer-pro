import { createClient } from '@supabase/supabase-js'

let client = null

export function hasSupabaseConfig() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_KEY)
}

// 用到时才创建：打包（next build）时没有这两个环境变量，提前创建会直接报错
export function getSupabase() {
  if (!client) {
    client = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)
  }
  return client
}
