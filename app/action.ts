'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addProject(formData: FormData) {
  // Await the client
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const live_url = formData.get('live_url') as string

  const { error } = await supabase.from('projects').insert({
    user_id: user.id,
    title,
    description,
    live_url,
  })

  if (error) throw new Error(error.message)
  
  revalidatePath('/dashboard')
}

export async function deleteProject(id: string) {
  // Await the client
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) throw new Error('Not authenticated')

  await supabase.from('projects').delete().match({ id, user_id: user.id })
  
  revalidatePath('/dashboard')
}