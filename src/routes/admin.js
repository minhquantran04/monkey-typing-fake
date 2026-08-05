'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { createSupabaseServerClient, createSupabaseAdminClient } from '@/src/configs/supabase'

const PAGE_SIZE = 25

export async function getProfile(supabase, userId) {
  return supabase
    .from('profiles')
    .select('id, user_name, email, role, avatar_url')
    .eq('id', userId)
    .single()
}

async function requireAdmin() {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Not authenticated' }

  const { data: profile, error: profileError } = await getProfile(supabase, user.id)
  if (profileError || profile?.role !== 'admin') return { error: 'Unauthorized' }

  return { supabase }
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

export async function getSampleTexts(supabase, { page = 1 } = {}) {
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  const { data: texts, error, count } = await supabase
    .from('sample_texts')
    .select('id, content, created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to)

  if (error) return { error: error.message }
  return { data: texts ?? [], count: count ?? 0 }
}

export async function getSampleTextById(supabase, id) {
  return supabase
    .from('sample_texts')
    .select('id, content, created_at')
    .eq('id', id)
    .single()
}

export async function createSampleText(formData) {
  const content = formData.get('content')

  const adminCheck = await requireAdmin()
  if (adminCheck.error) {
    redirect(`/admin/sample-texts?error=${encodeURIComponent(adminCheck.error)}`)
  }

  if (!content?.trim()) {
    redirect('/admin/sample-texts?error=Content%20cannot%20be%20empty')
  }

  const adminClient = createSupabaseAdminClient()
  const { error } = await adminClient
    .from('sample_texts')
    .insert({ content: content.trim() })

  if (error) {
    redirect(`/admin/sample-texts?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/admin/sample-texts')
  redirect('/admin/sample-texts')
}

export async function updateSampleText(formData) {
  const id = formData.get('id')
  const content = formData.get('content')

  const adminCheck = await requireAdmin()
  if (adminCheck.error) {
    redirect(`/admin/sample-texts/${id}/edit?error=${encodeURIComponent(adminCheck.error)}`)
  }

  if (!content?.trim()) {
    redirect(`/admin/sample-texts/${id}/edit?error=Content%20cannot%20be%20empty`)
  }

  const adminClient = createSupabaseAdminClient()
  const { error } = await adminClient
    .from('sample_texts')
    .update({ content: content.trim() })
    .eq('id', id)

  if (error) {
    redirect(
      `/admin/sample-texts/${id}/edit?error=${encodeURIComponent(error.message)}`
    )
  }

  revalidatePath('/admin/sample-texts')
  redirect('/admin/sample-texts')
}

export async function deleteSampleText(formData) {
  const id = formData.get('id')

  const adminCheck = await requireAdmin()
  if (adminCheck.error) {
    redirect(`/admin/sample-texts?error=${encodeURIComponent(adminCheck.error)}`)
  }

  const adminClient = createSupabaseAdminClient()
  const { error } = await adminClient
    .from('sample_texts')
    .delete()
    .eq('id', id)

  if (error) {
    redirect(`/admin/sample-texts?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/admin/sample-texts')
  redirect('/admin/sample-texts')
}
