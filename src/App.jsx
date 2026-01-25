import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Products from './pages/Products'
import Settings from './pages/Settings'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import CustomerView from './pages/CustomerView'


export default function App() {
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="p-4 md:p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<Dashboard/>} />
            <Route path="/users" element={<Users/>} />
            <Route path="/products" element={<Products/>} />
            <Route path="/settings" element={<Settings/>} />
            <Route path="/customers/:id" element={<CustomerView/>} />
          </Routes>
        </main>
      </div>
    </div>
  )
}