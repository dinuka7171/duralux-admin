import React, { useMemo, useState, useEffect } from 'react'
import projectsData from '../data/projects'
import StatusBadge from './StatusBadge'

export default function ProjectsTable() {
  const [query, setQuery] = useState('')
  const [perPage, setPerPage] = useState(10)
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(new Set())
  const [rows, setRows] = useState(projectsData)

  useEffect(() => {
    // filter rows based on query
    const q = query.trim().toLowerCase()
    const filtered = q
      ? projectsData.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.customer.toLowerCase().includes(q) ||
          p.assigned.toLowerCase().includes(q)
        )
      : projectsData
    setRows(filtered)
    setPage(1)
  }, [query])

  const total = rows.length
  const totalPages = Math.max(1, Math.ceil(total / perPage))
  const visible = useMemo(() => {
    const start = (page - 1) * perPage
    return rows.slice(start, start + perPage)
  }, [rows, page, perPage])

  const toggleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(new Set(visible.map(r => r.id)))
    } else {
      setSelected(new Set())
    }
  }

  const toggleSelectRow = (id) => {
    setSelected(prev => {
      const s = new Set(prev)
      if (s.has(id)) s.delete(id)
      else s.add(id)
      return s
    })
  }

  return (
    <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-600 dark:text-gray-300">Show</label>
          <select
            value={perPage}
            onChange={(e) => { setPerPage(Number(e.target.value)); setPage(1) }}
            className="px-2 py-1 border rounded bg-transparent text-sm"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
          <label className="text-sm text-gray-600 dark:text-gray-300">entries</label>
        </div>

        <div className="flex items-center gap-3">
          <input
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-3 py-2 border rounded text-sm bg-transparent"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead className="text-xs text-gray-500 dark:text-gray-300 uppercase">
            <tr>
              <th className="px-3 py-3 w-12">
                <input type="checkbox" onChange={toggleSelectAll} checked={visible.length > 0 && visible.every(r => selected.has(r.id))} />
              </th>
              <th className="px-3 py-3 text-left">Project Name</th>
              <th className="px-3 py-3 text-left">Customer</th>
              <th className="px-3 py-3 text-left">Start Date</th>
              <th className="px-3 py-3 text-left">End Date</th>
              <th className="px-3 py-3 text-left">Assigned</th>
              <th className="px-3 py-3 text-left">Status</th>
              <th className="px-3 py-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {visible.map(row => (
              <tr key={row.id} className="border-t dark:border-gray-700">
                <td className="px-3 py-3">
                  <input type="checkbox" checked={selected.has(row.id)} onChange={() => toggleSelectRow(row.id)} />
                </td>

                <td className="px-3 py-3">
                  <div className="flex items-start gap-3">
                    <img src={row.logo} alt="" className="h-8 w-8 rounded" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate">{row.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-300 truncate">{row.description}</div>
                    </div>
                  </div>
                </td>

                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <img src={row.customerAvatar} alt="" className="h-6 w-6 rounded-full" />
                    <div className="text-sm text-gray-700 dark:text-gray-200">{row.customer}</div>
                  </div>
                </td>

                <td className="px-3 py-3 text-sm text-gray-600 dark:text-gray-300">{row.startDate}</td>
                <td className="px-3 py-3 text-sm text-gray-600 dark:text-gray-300">{row.endDate}</td>

                <td className="px-3 py-3">
                  <div className="text-sm text-gray-700 dark:text-gray-200">{row.assigned}</div>
                </td>

                <td className="px-3 py-3">
                  <div style={{ minWidth: 120 }}>
                    <StatusBadge status={row.status} />
                  </div>
                </td>

                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <button title="View" className="px-2 py-1 border rounded text-sm">👁</button>
                    <button title="More" className="px-2 py-1 border rounded text-sm">⋯</button>
                  </div>
                </td>
              </tr>
            ))}

            {visible.length === 0 && (
              <tr>
                <td colSpan={8} className="px-3 py-8 text-center text-sm text-gray-500">No projects found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer / Pagination */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-gray-600 dark:text-gray-300">Showing {(page - 1) * perPage + (visible.length > 0 ? 1 : 0)} to {Math.min(page * perPage, total)} of {total} entries</div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 rounded bg-gray-100 dark:bg-gray-700 disabled:opacity-50"
          >
            Previous
          </button>

          <div className="px-3 py-1 border rounded text-sm bg-white dark:bg-gray-800">
            {page} / {totalPages}
          </div>

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 rounded bg-indigo-600 text-white disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}