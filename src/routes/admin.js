'use server'

import { createSupabaseServerClient } from '@/src/configs/supabase'

const PAGE_SIZE = 25

export async function getProfile(supabase, userId) {
  return supabase
    .from('profiles')
    .select('id, user_name, email, role')
    .eq('id', userId)
    .single()
}

export async function getAllScores(supabase, { page = 1 } = {}) {
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  const { data: scores, error, count } = await supabase
    .from('scores')
    .select('id, user_id, wpm, accuracy, created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to)

  if (error) return { error: error.message }
  if (!scores || scores.length === 0) return { data: [], count: count ?? 0 }

  const userIds = [...new Set(scores.map((s) => s.user_id))]
  const { data: profiles, error: profilesError } = await supabase
    .from('profiles')
    .select('id, user_name, email')
    .in('id', userIds)

  if (profilesError) return { error: profilesError.message }

  const profileById = new Map((profiles ?? []).map((p) => [p.id, p]))
  const merged = scores.map((s) => ({
    ...s,
    user_name: profileById.get(s.user_id)?.user_name ?? null,
    email: profileById.get(s.user_id)?.email ?? null,
  }))

  return { data: merged, count: count ?? 0 }
}
