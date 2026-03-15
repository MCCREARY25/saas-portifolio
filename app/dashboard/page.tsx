'use client'

import { addProject } from '@/app/actions'
import { useState } from 'react'

// This data would typically be passed from a layout or fetched via a hook
// For simplicity, we are rendering a form here.

export default function Dashboard() {
  const [loading, setLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    try {
      await addProject(formData)
      // Optionally reset form or show toast
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-bold mb-6">Add New Project</h2>
      
      <form action={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow">
        <div>
          <label className="block text-sm font-medium text-gray-700">Title</label>
          <input name="title" type="text" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border" />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea name="description" rows={3} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border sm:text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">URL</label>
          <input name="live_url" type="url" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border sm:text-sm" />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Add Project'}
        </button>
      </form>
    </div>
  )
}