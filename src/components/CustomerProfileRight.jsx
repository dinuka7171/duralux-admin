import React from 'react'
import Tabs from './Tabs'

function DetailsTable({ data }) {
  const keys = [
    ['Full Name', 'Surname', 'Company', 'Date of Birth', 'Mobile Number', 'Email Address', 'Location', 'Joining Date', 'Country', 'Communication', 'Allow Changes', 'Website']
  ][0]

  return (
    <div className="mt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
        <div className="space-y-3 text-sm text-gray-500 dark:text-gray-300">
          {keys.map((k) => (
            <div key={k} className="py-1">{k}:</div>
          ))}
        </div>

        <div className="space-y-3 text-sm text-gray-700 dark:text-gray-100">
          <div className="py-1">{data.name}</div>
          <div className="py-1">{data.surname}</div>
          <div className="py-1">{data.company}</div>
          <div className="py-1">{data.dob}</div>
          <div className="py-1">{data.phone}</div>
          <div className="py-1">{data.email}</div>
          <div className="py-1">{data.location}</div>
          <div className="py-1">{data.joiningDate}</div>
          <div className="py-1">{data.country}</div>
          <div className="py-1">{data.communication}</div>
          <div className="py-1">{data.allowChanges}</div>
          <div className="py-1 text-indigo-600"><a href={data.website} target="_blank" rel="noreferrer">{data.website}</a></div>
        </div>
      </div>
    </div>
  )
}

export default function CustomerProfileRight({ customer }) {
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'billing', label: 'Billing' },
    { id: 'activity', label: 'Activity' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'connection', label: 'Connection' },
    { id: 'security', label: 'Security' }
  ]

  return (
    <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-4">
          <Tabs tabs={tabs} />
        </div>

        <div className="flex items-center gap-2">
          <button className="text-sm px-3 py-1 border rounded">Updates</button>
          <button className="text-sm px-3 py-1 border rounded">Edit Profile</button>
        </div>
      </div>

      {/* Tab content - default show overview */}
      <div className="border-t dark:border-gray-700 pt-4">
        <h3 className="text-sm font-semibold mb-2">Profile About:</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          {customer.about}
        </p>

        <h4 className="text-sm font-semibold mt-6">Profile Details:</h4>
        <DetailsTable data={customer} />
      </div>
    </div>
  )
}