import React, { useEffect, useState } from "react";
import http from "../api/https";
import "./RoleForm.css"; // ✅ Import external CSS

const RoleForm = () => {
  const [title, setTitle] = useState("");
  const [roles, setRoles] = useState<{ _id: string; title: string }[]>([]);
  const [error, setError] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const fetchRoles = async () => {
    try {
      const res = await http.get("/master/role");
      setRoles(res.data.roles);
    } catch {
      setError("Failed to load roles");
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await http.post("/master/role", { title });
      setTitle("");
      fetchRoles();
    } catch (err: any) {
      setError(err.response?.data?.message || "Error occurred");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await http.delete(`/master/role/${id}`);
      fetchRoles();
    } catch (err: any) {
      setError(err.response?.data?.message || "Delete failed");
    }
  };

  const handleEdit = (id: string, currentTitle: string) => {
    setEditId(id);
    setEditTitle(currentTitle);
  };

  const handleUpdate = async () => {
    if (!editTitle.trim() || !editId) return;
    try {
      await http.put(`/master/role/${editId}`, { title: editTitle });
      setEditId(null);
      setEditTitle("");
      fetchRoles();
    } catch (err: any) {
      setError(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="role-form-container">
      <h2 className="text-lg fw-semibold mb-3">Roles</h2>

      {/* Add Role */}
      <form onSubmit={handleAdd} className="add-role-form">
        <input
          type="text"
          value={title}
          placeholder="New role"
          onChange={(e) => setTitle(e.target.value)}
          className="form-control rounded"
        />
        <button type="submit" className="btn btn-accent px-4">
          Add
        </button>
        {error && <p className="text-danger w-100 mb-0">{error}</p>}
      </form>

      {/* Table */}
      <div className="table-wrapper">
        <table className="role-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role, idx) => (
              <tr key={role._id}>
                <td>{idx + 1}</td>
                <td>
                  {editId === role._id ? (
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="form-control form-control-sm"
                    />
                  ) : (
                    role.title
                  )}
                </td>
                <td className="actions-cell">
                  {editId === role._id ? (
                    <>
                      <button
                        onClick={handleUpdate}
                        className="btn btn-accent btn-sm"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditId(null)}
                        className="btn btn-soft btn-sm"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(role._id, role.title)}
                        className="btn btn-soft btn-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(role._id)}
                        className="btn btn-danger btn-sm"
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
    </div>
  );
};

export default RoleForm;


// import React, { useEffect, useState } from "react";
// import http from "../api/https";

// const RoleForm = () => {
//   const [title, setTitle] = useState("");
//   const [roles, setRoles] = useState<{ _id: string; title: string }[]>([]);
//   const [error, setError] = useState("");
//   const [editId, setEditId] = useState<string | null>(null);
//   const [editTitle, setEditTitle] = useState("");

//   const fetchRoles = async () => {
//     try {
//       const res = await http.get("/master/role");
//       setRoles(res.data.roles); // Assuming roles is an array of { _id, title }
//     } catch (err) {
//       setError("Failed to load roles");
//     }
//   };

//   useEffect(() => {
//     fetchRoles();
//   }, []);

//   const handleAdd = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!title.trim()) return;

//     try {
//       await http.post("/master/role", { title });
//       setTitle("");
//       fetchRoles();
//     } catch (err: any) {
//       setError(err.response?.data?.message || "Error occurred");
//     }
//   };

//   const handleDelete = async (id: string) => {
//     try {
//       await http.delete(`/master/role/${id}`);
//       fetchRoles();
//     } catch (err: any) {
//       setError(err.response?.data?.message || "Delete failed");
//     }
//   };

//   const handleEdit = (id: string, currentTitle: string) => {
//     setEditId(id);
//     setEditTitle(currentTitle);
//   };

//   const handleUpdate = async () => {
//     if (!editTitle.trim() || !editId) return;

//     try {
//       await http.put(`/master/role/${editId}`, { title: editTitle });
//       setEditId(null);
//       setEditTitle("");
//       fetchRoles();
//     } catch (err: any) {
//       setError(err.response?.data?.message || "Update failed");
//     }
//   };

//   return (
//     <div className="border p-4 rounded-xl shadow">
//       <h2 className="text-xl font-semibold mb-2">Roles</h2>
//       <form onSubmit={handleAdd} className="space-y-2">
//         <input
//           type="text"
//           value={title}
//           placeholder="New role"
//           onChange={(e) => setTitle(e.target.value)}
//           className="border rounded px-3 py-1 w-full"
//         />
//         <button
//           type="submit"
//           className="m-2 bg-success text-white px-4 py-1 rounded"
//         >
//           Add
//         </button>
//         {error && <p className="text-red-500">{error}</p>}
//       </form>

//       <table className="mt-4 w-full text-left border">
//         <thead className="bg-gray-100">
//           <tr>
//             <th className="p-2 border-b">#</th>
//             <th className="p-2 border-b">Role</th>
//             <th className="p-2 border-b">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {roles.map((role, idx) => (
//             <tr key={role._id} className="border-b">
//               <td className="p-2">{idx + 1}</td>
//               <td className="p-2">
//                 {editId === role._id ? (
//                   <input
//                     type="text"
//                     value={editTitle}
//                     onChange={(e) => setEditTitle(e.target.value)}
//                     className="border px-2 py-1 rounded w-full"
//                   />
//                 ) : (
//                   role.title
//                 )}
//               </td>
//               <td className="p-2 space-x-2">
//                 {editId === role._id ? (
//                   <>
//                     <button
//                       onClick={handleUpdate}
//                       className="bg-success text-white px-3 py-1 rounded mx-1"
//                     >
//                       Save
//                     </button>
//                     <button
//                       onClick={() => setEditId(null)}
//                       className="bg-gray-400 text-dark px-3 py-1 rounded mx-1"
//                     >
//                       Cancel
//                     </button>
//                   </>
//                 ) : (
//                   <>
//                     <button
//                       onClick={() => handleEdit(role._id, role.title)}
//                       className="bg-secondary text-white px-3 py-1 rounded mx-1"
//                     >
//                       Edit
//                     </button>
//                     <button
//                       onClick={() => handleDelete(role._id)}
//                       className="bg-danger text-white px-3 py-1 rounded mx-1"
//                     >
//                       Delete
//                     </button>
//                   </>
//                 )}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default RoleForm;
