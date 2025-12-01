import { useState, useEffect } from "react";
import { API } from "./api";
import Item from "./components/Item";
import Table from "./components/Table";

export default function App() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [sort, setSort] = useState("createdAt:desc");
  const [totalPages, setTotalPages] = useState(1);

  // Fetch Items from backend
  const fetchItems = async () => {
    try {
      const res = await API.get(
        `/items?page=${page}&limit=${limit}&sort=${sort}&search=${search}`
      );

      setItems(res.data.data);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  // Fetch when filters change
  useEffect(() => {
    fetchItems();
  }, [page, limit, sort, search]); // ✅ added search

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6">

        <h1 className="text-3xl font-semibold mb-6 text-center">
          MERN CRUD Task
        </h1>

        {/* 🔍 Search Bar */}
        <input
          type="text"
          placeholder="Search by title..."
          className="border p-2 rounded w-full mb-4"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1); // reset pagination on new search
          }}
        />

        {/* Form Component */}
        <Item
          selected={selected}
          fetchItems={fetchItems}
          clear={() => setSelected(null)}
        />

        {/* Sorting + Limit Controls */}
        <div className="flex gap-4 my-5">
          <select
            className="border p-2 rounded"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            <option value="title:asc">Title ↑</option>
            <option value="title:desc">Title ↓</option>
            <option value="createdAt:asc">Date ↑</option>
            <option value="createdAt:desc">Date ↓</option>
          </select>

          <select
            className="border p-2 rounded"
            value={limit}
            onChange={(e) => {
              setLimit(e.target.value);
              setPage(1);
            }}
          >
            <option value="5">5 per page</option>
            <option value="10">10 per page</option>
            <option value="20">20 per page</option>
          </select>
        </div>

        {/* Table Component */}
        <Table
          items={items}
          onEdit={(item) => setSelected(item)}
          fetchItems={fetchItems}
        />

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-40"
          >
            Prev
          </button>

          <span className="font-medium">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-gray-700 text-white rounded disabled:opacity-40"
          >
            Next
          </button>
        </div>

      </div>
    </div>
  );
}
