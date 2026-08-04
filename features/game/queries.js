export async function getRandomSampleText(supabase) {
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

export async function insertScore(supabase, { userId, wpm, accuracy }) {
  return supabase
    .from('scores')
    .insert({ user_id: userId, wpm, accuracy })
}

export async function getScoresForUser(supabase, userId) {
  return supabase
    .from('scores')
    .select('id, wpm, accuracy, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
}
