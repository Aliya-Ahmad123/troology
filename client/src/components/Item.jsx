import { useState, useEffect } from "react";
import { API } from "../api";

export default function Item({ selected, fetchItems, clear }) {
  const [form, setForm] = useState({ title: "", description: "", isActive: true });

  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selected) await API.put(`/items/${selected._id}`, form);
    else await API.post("/items", form);

    fetchItems();
    clear();
    setForm({ title: "", description: "", isActive: true });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md p-5 rounded-xl mb-6 grid gap-4"
    >
      <h3 className="text-xl font-semibold">
        {selected ? "Update Item" : "Create Item"}
      </h3>

      <input
        className="border p-2 rounded"
        placeholder="Title"
        required
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        className="border p-2 rounded"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={form.isActive}
          onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
        />
        Active
      </label>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded"
      >
        {selected ? "Update" : "Create"}
      </button>
    </form>
  );
}
