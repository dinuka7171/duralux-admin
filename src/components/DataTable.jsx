import { useState } from "react";
import { Link } from "react-router-dom";
import Pagination from "./Pagination";

export default function DataTable({ data = [] }) {
  const [page, setPage] = useState(1);
  const perPage = 5;

  const start = (page - 1) * perPage;
  const paginated = data.slice(start, start + perPage);

  return (
    <div className="bg-white dark:bg-gray-800 rounded p-4 shadow">
      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left border-b dark:border-gray-700">
            <th className="py-2">Name</th>
            <th className="py-2">Email</th>
            <th className="py-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {paginated.length > 0 ? (
            paginated.map((c) => (
              <tr
                key={c.id}
                className="border-b dark:border-gray-700"
              >
                <td className="py-2">{c.name}</td>
                <td className="py-2">{c.email}</td>
                <td className="py-2">
                  <Link
                   to={`/customers/${c.id}`}>View
                    className="text-blue-500 hover:underline"
    
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center py-4">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <Pagination
        total={data.length}
        perPage={perPage}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}
