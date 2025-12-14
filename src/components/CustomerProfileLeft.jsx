import React from 'react'

function Stat({ value, label }) {
  return (
    <div className="flex-1 bg-white dark:bg-gray-800 border border-dashed border-gray-200 dark:border-gray-700 rounded p-4 text-center">
      <div className="text-lg font-bold">{value}</div>
      <div className="text-xs text-gray-500 dark:text-gray-300">{label}</div>
    </div>
  )
}

export default function CustomerProfileLeft({ customer }) {
  return (
    <aside className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md p-6 space-y-6">
      <div className="flex flex-col items-center">
        <div className="relative">
          <img
            src={customer.avatar}
            alt={customer.name}
            className="h-28 w-28 rounded-full object-cover border-4 border-white dark:border-gray-900 shadow-sm"
          />
          <span className="absolute right-0 bottom-0 h-4 w-4 rounded-full ring-2 ring-white dark:ring-gray-900 bg-green-400" title="online" />
        </div>

        <div className="text-center mt-3">
          <div className="text-lg font-semibold">{customer.name}</div>
          <div className="text-sm text-gray-500 dark:text-gray-300">{customer.email}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Stat value={customer.stats.followers} label="Followers" />
        <Stat value={customer.stats.following} label="Following" />
        <Stat value={customer.stats.engagement} label="Engagement" />
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
          <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="1.5" d="M12 2l3 7-3 2-3-2 3-7z"/></svg>
          <div>{customer.location}</div>
        </div>

        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
          <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="1.5" d="M3 5v6a9 9 0 009 9h0" /></svg>
          <div>{customer.phone}</div>
        </div>

        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
          <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="1.5" d="M3 8l9 6 9-6" /></svg>
          <div>{customer.email}</div>
        </div>
      </div>

      <div className="flex gap-3 mt-2">
        <button className="flex-1 px-3 py-2 border rounded text-sm text-gray-600 dark:text-gray-300">Delete</button>
        <button className="flex-1 px-3 py-2 rounded bg-indigo-600 text-white text-sm">Edit Profile</button>
      </div>
    </aside>
  )
}