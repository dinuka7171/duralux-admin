import React from 'react'
import { MailIcon, SendIcon, DeliveredIcon, OpenIcon, ClickIcon, BounceIcon } from '../ui/Icons'
import sample from '../data/dashboardData'

const Card = ({ icon, value, label }) => (
  <div className="flex-1 bg-white dark:bg-gray-800 border border-dashed border-gray-200 dark:border-gray-700 rounded-lg p-6 flex flex-col items-start gap-3">
    <div className="text-brand-500">{icon}</div>
    <div className="text-2xl font-bold">{value}</div>
    <div className="text-sm text-gray-500 dark:text-gray-300">{label}</div>
  </div>
)

export default function EmailReports() {
  const d = sample.emailCards
  return (
    <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold">Email Reports</h3>
          <div className="text-sm text-gray-500 dark:text-gray-300">Email Campaign Reports</div>
        </div>
        <button className="text-sm px-3 py-1 border rounded">View Alls</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card icon={<MailIcon/>} value={d.totalEmail} label="Total Email" />
        <Card icon={<SendIcon/>} value={d.emailSent} label="Email Sent" />
        <Card icon={<DeliveredIcon/>} value={d.emailDelivered} label="Emails Delivered" />
        <Card icon={<OpenIcon/>} value={d.emailOpened} label="Email Opened" />
        <Card icon={<ClickIcon/>} value={d.emailClicked} label="Email Clicked" />
        <Card icon={<BounceIcon/>} value={d.emailBounce} label="Email Bounce" />
      </div>
    </div>
  )
}