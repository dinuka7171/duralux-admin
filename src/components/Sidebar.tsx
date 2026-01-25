import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-20 md:w-64 bg-white dark:bg-gray-900 border-r dark:border-gray-800 p-4 flex flex-col">
      <div className="hidden md:flex items-center gap-3 mb-6">
        <div className="text-2xl font-bold">DURALUX</div>
      </div>

      <nav className="flex-1">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 p-2 rounded ${
              isActive
                ? "bg-gray-100 dark:bg-gray-800"
                : "text-gray-600 dark:text-gray-300"
            }`
          }
        >
          <span className="hidden md:inline">Dashboards</span>
         
        </NavLink>
        {/* add more nav items as needed */}
      </nav>

      <div className="mt-6 hidden md:block">
        <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded text-center">
          <div className="text-sm font-medium mb-2">Downloading Center</div>
          <p className="text-xs text-gray-500 dark:text-gray-300 mb-3">
            Duralux is a production ready CRM to get started up and running
            easily.
          </p>
          <button className="px-3 py-2 bg-indigo-600 text-white rounded text-sm">
            Download Now
          </button>
        </div>
      </div>
    </aside>
  );
}
