import React from 'react'

const mapColor = {
  'In Progress': 'bg-blue-100 text-blue-700',
  'Not Started': 'bg-yellow-100 text-yellow-700',
  'On Hold': 'bg-purple-100 text-purple-700',
  'Declined': 'bg-red-100 text-red-700',
  'Finished': 'bg-green-100 text-green-700',
  default: 'bg-gray-100 text-gray-700'
}

export default function StatusBadge({ status }) {
  const cls = mapColor[status] || mapColor.default
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs ${cls}`}>
      <span className={`h-2 w-2 rounded-full ${status === 'Finished' ? 'bg-green-500' : status === 'In Progress' ? 'bg-blue-500' : status === 'Not Started' ? 'bg-yellow-500' : status === 'On Hold' ? 'bg-purple-500' : status === 'Declined' ? 'bg-red-500' : 'bg-gray-400'}`} />
      <span>{status}</span>
    </div>
  )
}