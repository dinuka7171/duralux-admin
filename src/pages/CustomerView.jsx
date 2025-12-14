import React from 'react'
import CustomerProfileLeft from '../components/CustomerProfileLeft'
import CustomerProfileRight from '../components/CustomerProfileRight'
import sampleCustomer from '../data/customer'

export default function CustomerView() {
  const customer = sampleCustomer

  return (
    <div className="space-y-6">
      {/* Header / Breadcrumb */}
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Customers <span className="text-gray-300">/</span> Home <span className="text-gray-300">/</span> View
          </div>
          <h2 className="text-2xl font-semibold mt-1">Customer Profile</h2>
        </div>

        <div className="flex items-center gap-3">
          <button className="text-sm px-3 py-1 rounded border bg-white dark:bg-gray-800">☆ Follow</button>
          <button className="text-sm px-3 py-1 rounded bg-indigo-600 text-white">+ Create Customer</button>
        </div>
      </div>

      {/* Main content: left card + right tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <CustomerProfileLeft customer={customer} />
        </div>

        <div className="lg:col-span-2">
          <CustomerProfileRight customer={customer} />
        </div>
      </div>
    </div>
  )
}