import React from 'react'
import EmailReports from '../sections/EmailReports'
import VisitorsChart from '../sections/VisitorsChart'
import BrowserStats from '../sections/BrowserStats'
import SmallStatsRow from '../sections/SmallStatsRow'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Breadcrumb + Header row */}
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-gray-500 dark:text-gray-300">Dashboards <span className="text-gray-400">/</span> Home <span className="text-gray-400">/</span> Analytics</div>
          <h2 className="text-2xl font-semibold mt-1">Analytics</h2>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-3 py-2 border rounded bg-white dark:bg-gray-800 text-sm">DEC 01,25 - DEC 31,25</button>
          <button className="px-3 py-2 border rounded bg-white dark:bg-gray-800 text-sm">Filter</button>
        </div>
      </div>

      {/* Email report cards */}
      <EmailReports />

      {/* Main charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <VisitorsChart />
        </div>

        <div>
          <BrowserStats />
        </div>
      </div>

      {/* Small stat cards */}
      <SmallStatsRow />
    </div>
  )
}