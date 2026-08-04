import { redirect } from 'next/navigation'
import AdminSampleTextEdit from '@/src/components/pages/AdminSampleTextEdit'
import { createSupabaseServerClient } from '@/src/configs/supabase'
import { getProfile, getSampleTextById } from '@/src/routes/admin'

export default async function Page({ params, searchParams }) {
  const { id } = await params
  const { error: errorParam } = await searchParams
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

  const { data: text, error: textError } = await getSampleTextById(supabase, id)

  if (textError || !text) {
    redirect('/admin/sample-texts')
  }

  return <AdminSampleTextEdit id={text.id} content={text.content} error={error} />
}
