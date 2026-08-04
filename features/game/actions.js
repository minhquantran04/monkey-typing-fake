'use server'

import { createSupabaseServerClient } from '@/utils/supabase/server'
import { getRandomSampleText as fetchRandomSampleText, insertScore } from '@/features/game/queries'

export async function getRandomSampleText() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Not authenticated' }

  return fetchRandomSampleText(supabase)
}

export async function submitScore({ wpm, accuracy }) {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Not authenticated' }

  const { error } = await insertScore(supabase, { userId: user.id, wpm, accuracy })
  if (error) return { error: error.message }

  return { success: true }
}
