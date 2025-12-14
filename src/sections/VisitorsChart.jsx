import React from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js'
import sample from '../data/dashboardData'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

export default function VisitorsChart() {
  const labels = sample.months
  const data = {
    labels,
    datasets: [
      {
        label: 'Organic',
        data: sample.visitors.organic,
        borderColor: '#34D399',
        backgroundColor: 'rgba(52,211,153,0.08)',
        tension: 0.4,
        fill: true,
        pointRadius: 0,
        borderWidth: 2,
        borderDash: [6, 6],
      },
      {
        label: 'Referral',
        data: sample.visitors.referral,
        borderColor: '#60A5FA',
        backgroundColor: 'rgba(96,165,250,0.06)',
        tension: 0.4,
        fill: true,
        pointRadius: 0,
        borderWidth: 2,
        borderDash: [6, 6],
      },
      {
        label: 'Direct',
        data: sample.visitors.direct,
        borderColor: '#F472B6',
        backgroundColor: 'rgba(244,114,182,0.05)',
        tension: 0.4,
        fill: true,
        pointRadius: 0,
        borderWidth: 2,
        borderDash: [6, 6],
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { mode: 'index', intersect: false }
    },
    scales: {
      y: {
        grid: { color: 'rgba(0,0,0,0.04)' },
        ticks: { callback: v => `${v/1000}K` }
      },
      x: {
        grid: { display: false }
      }
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md p-4 h-96">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold">Visitors Overview</h4>
        <div className="text-sm text-gray-500 dark:text-gray-300">Jan - Jul</div>
      </div>

      <div className="h-80">
        <Line data={data} options={options} />
      </div>
    </div>
  )
}