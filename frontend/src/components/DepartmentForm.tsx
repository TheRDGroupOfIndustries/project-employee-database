import React, { useEffect, useState } from "react";
import http from "../api/https";

const DepartmentForm = () => {
  const [name, setName] = useState("");
  const [departments, setDepartments] = useState<{ _id: string; name: string }[]>([]);
  const [error, setError] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const fetchDepartments = async () => {
    try {
      const res = await http.get("/master/department");
      setDepartments(res.data.departments);
    } catch (err) {
      setError("Failed to fetch departments");
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      await http.post("/master/department", { name });
      setName("");
      fetchDepartments();
    } catch (err: any) {
      setError(err.response?.data?.message || "Add failed");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await http.delete(`/master/department/${id}`);
      fetchDepartments();
    } catch (err: any) {
      setError(err.response?.data?.message || "Delete failed");
    }
  };

  const handleEdit = (id: string, currentName: string) => {
    setEditId(id);
    setEditName(currentName);
  };

  const handleUpdate = async () => {
    if (!editName.trim() || !editId) return;

    try {
      await http.put(`/master/department/${editId}`, { name: editName });
      setEditId(null);
      setEditName("");
      fetchDepartments();
    } catch (err: any) {
      setError(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="border p-4 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-2">Departments</h2>

      <form onSubmit={handleAdd} className="space-y-2">
        <input
          type="text"
          value={name}
          placeholder="New department"
          onChange={(e) => setName(e.target.value)}
          className="border rounded px-3 py-1 w-full"
        />
        <button
          type="submit"
          className="m-2 bg-success text-white px-4 py-1 rounded"
        >
          Add
        </button>
        {error && <p className="text-red-500">{error}</p>}
      </form>

      <table className="mt-4 w-full text-left border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border-b">#</th>
            <th className="p-2 border-b">Department</th>
            <th className="p-2 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dep, idx) => (
            <tr key={dep._id} className="border-b">
              <td className="p-2">{idx + 1}</td>
              <td className="p-2">
                {editId === dep._id ? (
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="border px-2 py-1 rounded w-full"
                  />
                ) : (
                  dep.name
                )}
              </td>
              <td className="p-2 space-x-2">
                {editId === dep._id ? (
                  <>
                    <button
                      onClick={handleUpdate}
                      className="bg-success text-white px-3 py-1 rounded mx-1"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="bg-gray-400 text-dark px-3 py-1 rounded mx-1"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleEdit(dep._id, dep.name)}
                      className="bg-secondary text-white px-3 py-1 rounded mx-1"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(dep._id)}
                      className="bg-danger text-white px-3 py-1 rounded mx-1"
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DepartmentForm;
