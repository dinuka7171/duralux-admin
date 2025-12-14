import React from 'react'
import Sparkline from '../ui/Sparkline'
import sample from '../data/dashboardData'

const SmallCard = ({ title, value, change, color, data }) => (
  <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md p-4 flex items-center justify-between gap-4">
    <div>
      <div className="text-sm text-gray-500 dark:text-gray-300">{title}</div>
      <div className="text-2xl font-semibold">{value}</div>
      <div className={`text-sm ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}>{change >= 0 ? `+${change}%` : `${change}%`}</div>
    </div>

    <div className="w-40">
      <Sparkline values={data} stroke={color} />
    </div>
  </div>
)

export default function SmallStatsRow() {
  const s = sample.smallStats
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {s.map((c, i) => <SmallCard key={i} {...c} />)}
    </div>
  )
}