import { API } from "../api";

export default function Item({ items, onEdit, fetchItems }) {
  const handleDelete = async (id) => {
    await API.delete(`/items/${id}`);
    fetchItems();
  };

  return (
    <div className="overflow-x-auto rounded-lg shadow">
      <table className="min-w-full text-sm bg-white">
        <thead className="bg-gray-100 text-left text-gray-600">
          <tr>
            <th className="p-3">Title</th>
            <th className="p-3">Description</th>
            <th className="p-3">Status</th>
            <th className="p-3">Created</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map((i) => (
            <tr
              key={i._id}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="p-3">{i.title}</td>
              <td className="p-3">{i.description}</td>
              <td className="p-3">
                {i.isActive ? (
                  <span className="text-green-600 font-semibold">Active</span>
                ) : (
                  <span className="text-red-600 font-semibold">Inactive</span>
                )}
              </td>
              <td className="p-3">
                {new Date(i.createdAt).toLocaleString()}
              </td>

              <td className="p-3 flex gap-2">
                <button
                  onClick={() => onEdit(i)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(i._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
