import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import http from "../api/https";
import { Button, Modal } from "react-bootstrap";
import UpdateEmployee from "../components/UpdateEmployee";
import DocumentDownloadButtons from "../components/DocumentsDownloadButton";
import "./EmployeeData.css"; 

interface PopulatedRef {
  _id: string;
  name: string;
  title: string;
}

interface EmpData {
  _id: string;
  fullName: string;
  email: string;
  empCode: string;
  department: string | PopulatedRef;
  role: string | PopulatedRef;
  employmentType: string;
  joiningDate: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  isManagement: boolean;
  profileImage: string | null;
  aadhaarPdf: string | null;
  resumePdf: string | null;
}

export interface Role {
  _id: string;
  title: string;
}

export interface Department {
  _id: string;
  name: string;
}

const EmployeeData = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState<EmpData | null>(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const [err, setErr] = useState("");
  const [roles, setRoles] = useState<Role[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [updateClick, setUpdateClick] = useState<boolean>(false);

  useEffect(() => {
    const fetchMeta = async () => {
      try {
        const rolesRes = await http.get("/master/role");
        const depRes = await http.get("/master/department");
        setRoles(rolesRes.data.roles || []);
        setDepartments(depRes.data.departments || []);
      } catch (error) {
        console.error("Failed to fetch metadata:", error);
      }
    };
    fetchMeta();
  }, []);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await http.get(`/employee/${id}`);
        setEmployee(res.data.user);
      } catch (err) {
        console.error("Error fetching employee data", err);
        alert("Error fetching employee details");
      }
    };
    if (id) fetchEmployee();
  }, [id]);

  if (!employee) return <div className="text-center mt-5">Loading...</div>;

  const handleDelete = async () => {
    try {
      await http.delete(`/employee/${employee._id}`);
      navigate("/dashboard/admin-dashboard");
    } catch (error) {
      setErr((error as Error).message);
      navigate(`/dashboard/admin-dashboard/${employee._id}`);
    }
  };

  const resumeUrl = employee.resumePdf;
  const aadhaarUrl = employee.aadhaarPdf;

  return (
    <div className="container mt-5">
      <div className="employee-card shadow-sm p-4">
        {/* Header – Profile info */}
        <div className="row align-items-center mb-4">
          <div className="col-md-3 text-center m-2">
            {employee.profileImage ? (
              <img
                src={employee.profileImage}
                alt="Profile"
                className="profile-img"
              />
            ) : (
              <div className="no-profile-pic">
                {employee.fullName.charAt(0)}
              </div>
            )}
          </div>
          <div className="col-md-9">
            <h3 className="mb-1">{employee.fullName}</h3>
            <h5 className="mb-1 text-muted">
              (
              {typeof employee.role === "string"
                ? employee.role
                : employee.role?.title}
              )
            </h5>
            <span
              className={`badge ${
                employee.status === "Active" ? "bg-success" : "bg-danger"
              }`}
            >
              {employee.status}
            </span>
            <div className="mt-3">
              <DocumentDownloadButtons
                resumeUrl={resumeUrl}
                aadhaarUrl={aadhaarUrl}
              />
            </div>
          </div>
        </div>

        {/* Info or Update Mode */}
        {updateClick ? (
          <UpdateEmployee
            employee={employee}
            departments={departments.map((d) => ({
              ...d,
              title: "",
              name: d.name,
            }))}
            roles={roles.map((r) => ({ ...r, name: "", title: r.title }))}
          />
        ) : (
          <div className="row g-3 mb-2">
            <InfoItem label="Email" value={employee.email} />
            <InfoItem label="Employee Code" value={employee.empCode} />
            <InfoItem
              label="Department"
              value={
                typeof employee.department === "string"
                  ? employee.department
                  : employee.department?.name
              }
            />
            <InfoItem label="Employment Type" value={employee.employmentType} />
            <InfoItem
              label="Joining Date"
              value={new Date(employee.joiningDate).toLocaleDateString()}
            />
            <InfoItem
              label="Is Management?"
              value={employee.isManagement ? "Yes" : "No"}
            />
          </div>
        )}

        {/* Action Buttons */}
        <div className="d-flex flex-wrap gap-2 mt-  3 justify-content-between">
          <Button
            onClick={() => setUpdateClick(!updateClick)}
            className={`btn-action ${updateClick ? "btn-soft" : "btn-edit-toggle"}`}
          >
            {updateClick ? "Cancel" : "Edit"}
          </Button>
          <button
            onClick={() => setShowModal(true)}
            className="btn btn-danger btn-action shadow-sm"
          >
            Delete
          </button>
        </div>

        {err && (
          <p className="text-center p-2 text-danger">
            HR cannot delete employee.
          </p>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <Modal centered show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Body>
          <p>Do you want to delete {employee.fullName}?</p>
        </Modal.Body>
        <Modal.Footer>
          <Button
            className="btn-soft btn-action"
            onClick={() => setShowModal(false)}
          >
            Close
          </Button>
          <Button
            className="btn-done btn-action"
            onClick={() => {
              setShowModal(false);
              handleDelete();
            }}
          >
            Confirm
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

const InfoItem = ({
  label,
  value,
}: {
  label: string;
  value: string | number | boolean | null | undefined;
}) => (
  <div className="col-sm-6 col-md-4">
    <div className="info-item">
      <strong>{label}:</strong>
      <div className="text-muted">{value || "—"}</div>
    </div>
  </div>
);

export default EmployeeData;


// import { useNavigate, useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import http from "../api/https";
// import { Button, Modal } from "react-bootstrap";
// import UpdateEmployee from "../components/UpdateEmployee";
// import DocumentDownloadButtons from "../components/DocumentsDownloadButton";

// interface PopulatedRef {
//   _id: string;
//   name: string;
//   title: string;
// }

// interface EmpData {
//   _id: string;
//   fullName: string;
//   email: string;
//   empCode: string;
//   department: string | PopulatedRef;
//   role: string | PopulatedRef;
//   employmentType: string;
//   joiningDate: string;
//   status: string;
//   createdAt: string;
//   updatedAt: string;
//   __v: number;
//   isManagement: boolean;
//   profileImage: string | null;
//   aadhaarPdf: string | null;
//   resumePdf: string | null;
// }
// export interface Role {
//   _id: string;
//   title: string;
// }

// export interface Department {
//   _id: string;
//   name: string;
// }
 
// const EmployeeData = () => {
//   const { id } = useParams();
//   const [employee, setEmployee] = useState<EmpData | null>(null);
//   const [showModal, setShowModal] = useState(false);
//   const navigate = useNavigate();
//   const [err, setErr] = useState("");
//   const [roles, setRoles] = useState<Role[]>([]);
//   const [departments, setDepartments] = useState<Department[]>([]);

//   const [updateClick, setUpdateClick] = useState<Boolean>(false);
//   useEffect(() => {
//     const fetchMeta = async () => {
//       try {
//         const rolesRes = await http.get("/master/role");
//         const depRes = await http.get("/master/department");

//         setRoles(rolesRes.data.roles || []);
//         setDepartments(depRes.data.departments || []);
//       } catch (error) {
//         console.error("Failed to fetch metadata:", error);
//       }
//     };

//     fetchMeta();
//   }, []);

//   useEffect(() => {
//     const fetchEmployee = async () => {
//       try {
//         const res = await http.get(`/employee/${id}`);
//         setEmployee(res.data.user);
//       } catch (err) {
//         console.error("Error fetching employee data", err);
//         alert("Error fetching employee details");
//       }
//     };

//     if (id) fetchEmployee();
//   }, [id]);

//   if (!employee) return <div className="text-center mt-5">Loading...</div>;

//   const handleDelete = async () => {
//     try {
//       const res = await http.delete(`/employee/${employee._id}`);
//       console.log(res.data);

//       navigate("/dashboard/admin-dashboard");
//     } catch (error) {
//       console.log((error as Error).message);
//       setErr((error as Error).message);
//       navigate(`/dashboard/admin-dashboard/${employee._id}`);
//     }
//   };
//   const resumeUrl = employee.resumePdf;
//   const aadhaarUrl = employee.aadhaarPdf;

//   return (
//     <div className="container mt-5">
//       <div className="card shadow-sm p-4">
//         <div className="row align-items-center mb-4">
//           <div className="col-md-3 text-center m-2">
//             {employee.profileImage ? (
//               <img
//                 src={employee.profileImage}
//                 alt="Profile"
//                 className="img-fluid rounded-circle"
//                 style={{ width: "150px", height: "150px", objectFit: "cover" }}
//               />
//             ) : (
//               <div
//                 className="bg-secondary text-white rounded-circle d-flex align-items-center justify-content-center"
//                 style={{ width: "150px", height: "150px", fontSize: "2rem" }}
//               >
//                 {employee.fullName.charAt(0)}
//               </div>
//             )}
//           </div>
//           <div className="col-md-9">
//             <h3 className="mb-1">{employee.fullName}</h3>
//             <h5 className="mb-1 text-muted">(
//               {typeof employee.role === "string"
//                 ? employee.role
//                 : employee.role?.title}
//             )</h5>
//             <span
//               className={`badge ${
//                 employee.status === "Active" ? "bg-success" : "bg-danger"
//               }`}
//             >
//               {employee.status}
//             </span>
//             <DocumentDownloadButtons
//               resumeUrl={resumeUrl}
//               aadhaarUrl={aadhaarUrl}
//             />
//           </div>
//         </div>

//         {updateClick ? (
//           <UpdateEmployee
//             employee={employee}
//             departments={departments.map((d) => ({
//               ...d,
//               title: "",
//               name: d.name,
//             }))}
//             roles={roles.map((r) => ({ ...r, name: "", title: r.title }))}
//           />
//         ) : (
//           <div className=" row g-3 mb-2">
//             <InfoItem label="Email" value={employee.email} />
//             <InfoItem label="Employee Code" value={employee.empCode} />
//             <InfoItem
//               label="Department"
//               value={
//                 typeof employee.department === "string"
//                   ? employee.department
//                   : employee.department?.name
//               }
//             />
//             <InfoItem label="Employment Type" value={employee.employmentType} />
//             <InfoItem
//               label="Joining Date"
//               value={new Date(employee.joiningDate).toLocaleDateString()}
//             />
//             <InfoItem
//               label="Is Management?"
//               value={employee.isManagement ? "Yes" : "No"}
//             />
//           </div>
//         )}

//         <div className="d-flex flex-wrap gap-2 mt-3 justify-content-between">
//           <Button
//             onClick={() => {
//               setUpdateClick(!updateClick);
//             }}
//             className=" bg-secondary text-white px-3 py-0  rounded-2 shadow-sm material-symbols-outlined"
//           >
//             {updateClick ? "Cancel" : "Edit"}
//           </Button>
//           <button
//             onClick={() => setShowModal(true)}
//             className="btn btn-danger px-4 py-2 rounded-2 shadow-sm"
//           >
//             Delete
//           </button>
//         </div>
//         <div>
//           {err && (
//             <p className="text-center p-2 text-danger">
//               HR cannot delete employee.
//             </p>
//           )}
//         </div>
//       </div>
//       <Modal centered show={showModal} onHide={() => setShowModal(false)}>
//         <Modal.Body>
//           <p>Do you want to delete {employee.fullName}?</p>
//         </Modal.Body>

//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowModal(false)}>
//             Close
//           </Button>
//           <Button
//             variant="danger"
//             onClick={() => {
//               setShowModal(false);
//               handleDelete();
//             }}
//           >
//             Confirm
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// };

// const InfoItem = ({
//   label,
//   value,
// }: {
//   label: string;
//   value: string | number | boolean | null | undefined;
// }) => (
//   <div className="col-sm-6 col-md-4">
//     <div className="border rounded p-3 h-100 bg-light">
//       <strong>{label}:</strong>
//       <div className="text-muted">{value || "—"}</div>
//     </div>
//   </div>
// );

// export default EmployeeData;

