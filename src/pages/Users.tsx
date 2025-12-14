import React from "react";
import PaginatedTable from "../components/PaginatedTable";

export default function Users() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Customers</h1>
      <PaginatedTable
        endpoint="http://localhost:5173/users"
        defaultPageSize={10}
      />
    </div>
  );
}
