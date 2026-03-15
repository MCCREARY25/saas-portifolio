import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

// In Next.js 15, params is a Promise
export default async function PublicProfile({ 
  params 
}: { 
  params: Promise<{ username: string }> 
}) {
  // 1. Await params
  const { username } = await params
  
  // 2. Await the Supabase client
  const supabase = await createClient()
  
  const { data: profile } = await supabase
    .from('profiles')
    .select('*, projects(*)')
    .eq('username', username)
    .single()

  if (!profile) return notFound()

  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">{profile.full_name}</h1>
          <p className="mt-2 text-lg text-gray-600">{profile.bio}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profile.projects.map((project: any) => (
            <div key={project.id} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition">
              <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{project.description}</p>
              {project.live_url && (
                <a href={project.live_url} target="_blank" rel="noopener noreferrer" 
                   className="mt-4 inline-block text-blue-600 hover:underline text-sm font-medium">
                   Visit Project &rarr;
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}