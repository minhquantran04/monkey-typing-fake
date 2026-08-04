import { redirect } from 'next/navigation'
import ListSampleTextsManagementPage from '@/src/components/pages/admin/samples/ListSampleTextsManagementPage'
import { createSupabaseServerClient } from '@/src/configs/supabase'
import { getProfile, getSampleTexts } from '@/src/routes/admin'

export default async function Page({ searchParams }) {
  const { page: pageParam, error: errorParam } = await searchParams
  const page = Math.max(1, parseInt(pageParam, 10) || 1)
  const error = errorParam ? decodeURIComponent(errorParam) : null

  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile, error: profileError } = await getProfile(supabase, user.id)

  if (profileError) {
    console.error('Error fetching profile:', profileError)
    redirect('/')
  }

  if (profile?.role !== 'admin') {
    redirect('/')
  }

  const { data: texts, count, error: textsError } = await getSampleTexts(supabase, { page })

  return (
    <ListSampleTextsManagementPage texts={texts ?? []} page={page} totalCount={count ?? 0} error={error || textsError} />
  )
}
