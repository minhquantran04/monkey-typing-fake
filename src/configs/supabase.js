import { createBrowserClient, createServerClient } from '@supabase/ssr'
import { createClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Browser client (for use in Client Components)
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)

// Server client (for use in Server Components and Server Actions)
export async function createSupabaseServerClient() {
  const cookieStore = await cookies()

  // @ts-ignore - False positive: code uses getAll/setAll correctly
  return createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet, headers) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Called from a Server Component that can't set cookies — ignore,
            // proxy.js refreshes the session for those requests instead.
          }
        },
      },
    }
  )
}

// Admin client (for use in Server Actions with admin role verification)
// Uses service role key to bypass RLS — must only be used after requireAdmin() check
export function createSupabaseAdminClient() {
  if (!supabaseServiceRoleKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is not defined in environment variables')
  }

  return createClient(supabaseUrl, supabaseServiceRoleKey)
}
