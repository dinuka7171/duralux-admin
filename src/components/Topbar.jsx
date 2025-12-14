import React from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../utils/ThemeContext'

export default function Topbar() {
  const { dark, setDark } = useTheme()
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="flex items-center gap-3">
        <button className="md:hidden p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
        <div className="hidden md:block">
          <button className="px-3 py-1 border rounded">Mega Menu</button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input className="hidden md:block px-3 py-1 border rounded bg-transparent" placeholder="Search..." />
        <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">🔔</button>
        <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">⚙️</button>
        <button onClick={() => setDark(!dark)} className="px-3 py-1 border rounded">{dark ? 'Light' : 'Dark'}</button>
        <div className="h-8 w-8 rounded-full bg-gray-300 dark:bg-gray-700" />
      </div>
    </header>
  )
}