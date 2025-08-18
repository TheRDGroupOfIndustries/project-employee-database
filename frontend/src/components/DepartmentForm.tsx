import React, { useEffect, useState } from "react";
import http from "../api/https";
import "./DepartmentForm.css"; // ✅ External CSS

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
    <div className="dept-form-container">
      <h2 className="text-lg fw-semibold mb-3">Departments</h2>

      {/* Add department form */}
      <form onSubmit={handleAdd} className="add-dept-form">
        <input
          type="text"
          value={name}
          placeholder="New department"
          onChange={(e) => setName(e.target.value)}
          className="form-control rounded"
        />
        <button type="submit" className="btn btn-accent">
          Add
        </button>
        {error && <p className="text-danger w-100 mb-0">{error}</p>}
      </form>

      {/* Table */}
      <div className="table-wrapper">
        <table className="dept-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dep, idx) => (
              <tr key={dep._id}>
                <td>{idx + 1}</td>
                <td>
                  {editId === dep._id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="form-control form-control-sm"
                    />
                  ) : (
                    dep.name
                  )}
                </td>
                <td className="actions-cell">
                  {editId === dep._id ? (
                    <>
                      <button onClick={handleUpdate} className="btn btn-accent btn-sm">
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
                        onClick={() => handleEdit(dep._id, dep.name)}
                        className="btn btn-soft btn-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(dep._id)}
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

export default DepartmentForm;



// import React, { useEffect, useState } from "react";
// import http from "../api/https";

// const DepartmentForm = () => {
//   const [name, setName] = useState("");
//   const [departments, setDepartments] = useState<{ _id: string; name: string }[]>([]);
//   const [error, setError] = useState("");
//   const [editId, setEditId] = useState<string | null>(null);
//   const [editName, setEditName] = useState("");

//   const fetchDepartments = async () => {
//     try {
//       const res = await http.get("/master/department");
//       setDepartments(res.data.departments);
//     } catch (err) {
//       setError("Failed to fetch departments");
//     }
//   };

//   useEffect(() => {
//     fetchDepartments();
//   }, []);

//   const handleAdd = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!name.trim()) return;

//     try {
//       await http.post("/master/department", { name });
//       setName("");
//       fetchDepartments();
//     } catch (err: any) {
//       setError(err.response?.data?.message || "Add failed");
//     }
//   };

//   const handleDelete = async (id: string) => {
//     try {
//       await http.delete(`/master/department/${id}`);
//       fetchDepartments();
//     } catch (err: any) {
//       setError(err.response?.data?.message || "Delete failed");
//     }
//   };

//   const handleEdit = (id: string, currentName: string) => {
//     setEditId(id);
//     setEditName(currentName);
//   };

//   const handleUpdate = async () => {
//     if (!editName.trim() || !editId) return;

//     try {
//       await http.put(`/master/department/${editId}`, { name: editName });
//       setEditId(null);
//       setEditName("");
//       fetchDepartments();
//     } catch (err: any) {
//       setError(err.response?.data?.message || "Update failed");
//     }
//   };

//   return (
//     <div className="p-4 bg-white rounded-4 shadow-sm">
//       <style>{`
//         /* Fully borderless table */
//         .dept-table {
//           border: none;
//           border-collapse: collapse;
//           width: auto;          /* don't stretch full width */
//           min-width: 300px;
//         }
//         .dept-table th,
//         .dept-table td {
//           border: none !important;
//         }
//         .dept-table th {
//           background-color: #f8f9fa;
//           font-weight: 500;
//           color: #555;
//         }
//         /* Buttons */
//         .btn-accent {
//           background-color: #7b4dd2;
//           color: #fff;
//           border: none;
//           transition: all 0.2s ease-in-out;
//         }
//         .btn-accent:hover {
//           background-color: #693ac2;
//         }
//         .btn-soft {
//           background-color: #f1f1f1;
//           color: #333;
//           border: none;
//         }
//         .btn-soft:hover {
//           background-color: #e2e2e2;
//         }
//       `}</style>

//       <h2 className="text-lg fw-semibold mb-3">Departments</h2>

//       {/* Add department form */}
//       <form onSubmit={handleAdd} className="mb-3 d-flex flex-wrap gap-2 align-items-center">
//         <input
//           type="text"
//           value={name}
//           placeholder="New department"
//           onChange={(e) => setName(e.target.value)}
//           className="form-control rounded"
//           style={{ maxWidth: "250px" }}
//         />
//         <button type="submit" className="btn btn-accent px-4">
//           Add
//         </button>
//         {error && <p className="text-danger w-100 mb-0">{error}</p>}
//       </form>

//       {/* Table aligned left */}
//       <div className="d-flex justify-content-start">
//         <table className="dept-table">
//           <thead>
//             <tr>
//               <th className="p-2">#</th>
//               <th className="p-2">Department</th>
//               <th className="p-2">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {departments.map((dep, idx) => (
//               <tr key={dep._id}>
//                 <td className="p-2">{idx + 1}</td>
//                 <td className="p-2">
//                   {editId === dep._id ? (
//                     <input
//                       type="text"
//                       value={editName}
//                       onChange={(e) => setEditName(e.target.value)}
//                       className="form-control form-control-sm"
//                     />
//                   ) : (
//                     dep.name
//                   )}
//                 </td>
//                 <td className="p-2 d-flex flex-wrap gap-1">
//                   {editId === dep._id ? (
//                     <>
//                       <button
//                         onClick={handleUpdate}
//                         className="btn btn-accent btn-sm"
//                       >
//                         Save
//                       </button>
//                       <button
//                         onClick={() => setEditId(null)}
//                         className="btn btn-soft btn-sm"
//                       >
//                         Cancel
//                       </button>
//                     </>
//                   ) : (
//                     <>
//                       <button
//                         onClick={() => handleEdit(dep._id, dep.name)}
//                         className="btn btn-soft btn-sm"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => handleDelete(dep._id)}
//                         className="btn btn-danger btn-sm"
//                       >
//                         Delete
//                       </button>
//                     </>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default DepartmentForm;

