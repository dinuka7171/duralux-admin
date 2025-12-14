import React from "react";
import { useNavigate } from "react-router-dom";

type HeaderProps = {
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Header({ setCollapsed }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="h-16 flex items-center justify-between px-6 bg-white dark:bg-gray-800 border-b">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setCollapsed((v) => !v)}
          className="p-2 rounded bg-gray-100 dark:bg-gray-700"
          aria-label="Toggle sidebar"
        >
          ☰
        </button>

        <div className="text-sm text-gray-500">
          Dashboards / Home / Analytics
        </div>
      </div>

      <div className="flex items-center gap-4">
        <input
          placeholder="Search..."
          className="border rounded px-3 py-1"
          aria-label="Search"
        />
        <button
          onClick={() => navigate("/users")}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Create
        </button>
      </div>
    </header>
  );
}
