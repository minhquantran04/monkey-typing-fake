import Home from '@/src/components/pages/public/Home'
import { createSupabaseServerClient } from '@/src/configs/supabase'
import { getRandomSampleText } from '@/src/routes/game'
import { getProfile } from '@/src/routes/admin'

export default async function Page() {
	const supabase = await createSupabaseServerClient()
	const {
		data: { user },
	} = await supabase.auth.getUser()

	if (!user) {
		return <Home user={user} />
	}

	const [{ data, error }, { data: profile, error: profileError }] = await Promise.all([
		getRandomSampleText(supabase),
		getProfile(supabase, user.id),
	])
	if (profileError) {
		console.error('Error fetching profile:', profileError)
	}

	return (
		<Home
			user={user}
			initialSampleText={data?.content ?? ''}
			initialSampleTextError={error ?? ''}
			isAdmin={profile?.role === 'admin'}
		/>
	)
}
