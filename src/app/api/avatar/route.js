import { NextResponse } from 'next/server'
import { createSupabaseServerClient, createSupabaseAdminClient } from '@/src/configs/supabase'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB
const ALLOWED_TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
}

export async function POST(request) {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  }

  const formData = await request.formData()
  const file = formData.get('avatar')

  if (!file || typeof file === 'string') {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 })
  }

  const ext = ALLOWED_TYPES[file.type]
  if (!ext) {
    return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 })
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: 'File is too large (max 5MB)' }, { status: 400 })
  }

  const adminClient = createSupabaseAdminClient()

  const { data: existingFiles } = await adminClient.storage.from('user_img').list(user.id)
  if (existingFiles?.length) {
    await adminClient.storage
      .from('user_img')
      .remove(existingFiles.map((f) => `${user.id}/${f.name}`))
  }

  const path = `${user.id}/avatar.${ext}`
  const { error: uploadError } = await adminClient.storage
    .from('user_img')
    .upload(path, file, { contentType: file.type, upsert: true })

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 })
  }

  const {
    data: { publicUrl },
  } = adminClient.storage.from('user_img').getPublicUrl(path)
  const avatarUrl = `${publicUrl}?v=${Date.now()}`

  const { error: updateError } = await adminClient
    .from('profiles')
    .update({ avatar_url: avatarUrl })
    .eq('id', user.id)

  if (updateError) {
    return NextResponse.json({ error: updateError.message }, { status: 500 })
  }

  return NextResponse.json({ data: { avatar_url: avatarUrl } })
}
