'use server'

import { createSupabaseServerClient, createSupabaseAdminClient } from '@/src/configs/supabase'

async function getRandomSampleTextQuery(supabase) {
  const { count, error: countError } = await supabase
    .from('sample_texts')
    .select('id', { count: 'exact', head: true })

  if (countError) return { error: countError.message }
  if (!count) return { error: 'No sample texts available' }

  const randomIndex = Math.floor(Math.random() * count)

  const { data, error } = await supabase
    .from('sample_texts')
    .select('id, content')
    .order('id')
    .range(randomIndex, randomIndex)
    .single()

  if (error) return { error: error.message }
  return { data }
}

export async function getRandomSampleText(supabase) {
  if (!supabase) {
    supabase = await createSupabaseServerClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return { error: 'Not authenticated' }
  }

  return getRandomSampleTextQuery(supabase)
}

export async function submitScore({ wpm, accuracy }) {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Not authenticated' }

  const adminClient = createSupabaseAdminClient()
  const { error } = await adminClient
    .from('scores')
    .insert({ user_id: user.id, wpm, accuracy })

  if (error) return { error: error.message }

  return { success: true }
}

export async function getScoresForUser(supabase, userId) {
  return supabase
    .from('scores')
    .select('id, wpm, accuracy, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
}
