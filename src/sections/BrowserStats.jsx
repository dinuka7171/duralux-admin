import React from 'react'
import sample from '../data/dashboardData'

const Row = ({ name, percent, color }) => (
  <div className="flex items-center justify-between py-2 border-b last:border-b-0 dark:border-gray-700">
    <div className="flex items-center gap-3">
      <div className="h-8 w-8 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-700 text-sm">{name[0]}</div>
      <div>
        <div className="text-sm font-medium">{name}</div>
        <div className="text-xs text-gray-500 dark:text-gray-300">Details</div>
      </div>
    </div>

    <div className="w-36">
      <div className="text-sm text-right">{percent}%</div>
      <div className="h-2 mt-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div style={{ width: `${percent}%`, background: color }} className="h-2 rounded-full" />
      </div>
    </div>
  </div>
)

export default function BrowserStats() {
  return (
    <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md p-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold">Browser States</h4>
        <button className="text-xs px-2 py-1 border rounded">Explore</button>
      </div>

      <div className="space-y-2">
        {sample.browsers.map(b => <Row key={b.name} name={b.name} percent={b.percent} color={b.color} />)}
      </div>
    </div>
  )
}