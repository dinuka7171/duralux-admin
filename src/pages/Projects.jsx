import React from 'react'
import Projects from './pages/Projects';jsx
import ProjectsTable from '../components/ProjectsTable'

export default function Projects() {
  return (
    <div className="space-y-6">
      {/* Header / Breadcrumb */}
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Projects <span className="text-gray-300">/</span> Home <span className="text-gray-300">/</span> List
          </div>
          <h2 className="text-2xl font-semibold mt-1">Projects</h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2">
            <button className="p-2 rounded border bg-white dark:bg-gray-800 text-sm">📈</button>
            <button className="p-2 rounded border bg-white dark:bg-gray-800 text-sm">⚙️</button>
            <button className="p-2 rounded border bg-white dark:bg-gray-800 text-sm">✏️</button>
          </div>
          <button className="px-3 py-2 rounded bg-indigo-600 text-white text-sm">+ Create Project</button>
        </div>
      </div>

      <ProjectsTable />
    </div>
  )
}