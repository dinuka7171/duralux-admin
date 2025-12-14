import React, { useState } from 'react'

export default function Tabs({ tabs = [] }) {
  const [active, setActive] = useState(tabs[0]?.id || '')

  return (
    <div className="flex items-center gap-1 bg-transparent">
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => setActive(t.id)}
          className={`px-4 py-2 text-sm rounded-t-md ${active === t.id ? 'bg-white dark:bg-gray-900 border-t border-x border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-300'}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}