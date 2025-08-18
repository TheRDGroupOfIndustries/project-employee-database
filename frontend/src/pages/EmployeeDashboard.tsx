import { useEffect, useState } from "react";
import { getUserFromToken } from "../utils/getUserFromToken";
import http from "../api/https";
import DocumentDownloadButtons from "../components/DocumentsDownloadButton";
import "./EmployeeDashboard.css"; 

interface PopulatedRef {
  _id: string;
  name?: string;
  title?: string;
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

const EmployeeDashboard = () => {
  const [user, setUser] = useState<EmpData | null>(null);

  useEffect(() => {
    const tokenUser = getUserFromToken();
    if (!tokenUser) return;

    const fetchUser = async () => {
      try {
        const res = await http.get(`/employee/${tokenUser.id}`);
        setUser(res.data.user);
      } catch (error) {
        console.error("Failed to fetch user:", (error as Error).message);
      }
    };

    fetchUser();
  }, []);

  const getRole = () => {
    if (!user?.role) return "-";
    return typeof user.role === "string" ? user.role : user.role.title || "-";
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <h4 className="mb-4 fw-bold welcome-text">
        Welcome, {user?.fullName || "-"}
        <span className="text-muted"> ({getRole()})</span>
      </h4>

      {/* Profile Card */}
      <div className="dashboard-card mb-4">
        <h5 className="section-title">Profile Details</h5>

        <div className="row mb-2">
          <div className="col-sm-3 profile-label">Full Name:</div>
          <div className="col-sm-9 profile-value">{user?.fullName || "-"}</div>
        </div>

        <div className="row mb-2">
          <div className="col-sm-3 profile-label">Email:</div>
          <div className="col-sm-9 profile-value">{user?.email || "-"}</div>
        </div>

        <div className="row mb-2">
          <div className="col-sm-3 profile-label">Employee Code:</div>
          <div className="col-sm-9 profile-value">{user?.empCode || "-"}</div>
        </div>

        <div className="row mb-2">
          <div className="col-sm-3 profile-label">Role:</div>
          <div className="col-sm-9 profile-value">{getRole()}</div>
        </div>
      </div>

      {/* Documents Card */}
      <div className="document-card">
        <h5 className="mb-3 fw-semibold">Your Documents</h5>
        <DocumentDownloadButtons
          resumeUrl={user?.resumePdf}
          aadhaarUrl={user?.aadhaarPdf}
        />
      </div>
    </div>
  );
};

export default EmployeeDashboard;


// import { useEffect, useState } from "react";
// import { getUserFromToken } from "../utils/getUserFromToken";
// import http from "../api/https";
// import DocumentDownloadButtons from "../components/DocumentsDownloadButton";

// interface PopulatedRef {
//   _id: string;
//   name?: string;
//   title?: string;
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

// const EmployeeDashboard = () => {
//   const [user, setUser] = useState<EmpData | null>(null);

//   useEffect(() => {
//     const tokenUser = getUserFromToken();
//     if (!tokenUser) return;

//     const fetchUser = async () => {
//       try {
//         const res = await http.get(`/employee/${tokenUser.id}`);
//         setUser(res.data.user);
//         console.log(res.data);
//       } catch (error) {
//         console.error("Failed to fetch user:", (error as Error).message);
//       }
//     };

//     fetchUser();
//   }, []);

//   const getRole = () => {
//     if (!user?.role) return "-";
//     return typeof user.role === "string" ? user.role : user.role.title || "-";
//   };

//   // const getDepartment = () => {
//   //   if (!user?.department) return "-";
//   //   return typeof user.department === "string"
//   //     ? user.department
//   //     : user.department.name || "-";
//   // };

//   return (
//     <div className="container py-4">
//       <h4 className="mb-4 fw-bold">
//         Welcome, {user?.fullName}
//         <span className="text-muted"> ({getRole()})</span>
//       </h4>

//       <div className="card p-4 shadow-sm border-0 rounded-3 bg-light">
//         <h5 className="mb-3 text-primary fw-semibold">Profile Details</h5>

//         <div className="row mb-2">
//           <div className="col-sm-3 text-muted fw-semibold">Full Name:</div>
//           <div className="col-sm-9">{user?.fullName || "-"}</div>
//         </div>

//         <div className="row mb-2">
//           <div className="col-sm-3 text-muted fw-semibold">Email:</div>
//           <div className="col-sm-9">{user?.email || "-"}</div>
//         </div>

//         <div className="row mb-2">
//           <div className="col-sm-3 text-muted fw-semibold">Employee Code:</div>
//           <div className="col-sm-9">{user?.empCode || "-"}</div>
//         </div>

//         <div className="row mb-2">
//           <div className="col-sm-3 text-muted fw-semibold">Role:</div>
//           <div className="col-sm-9">{getRole()}</div>
//         </div>
//       </div>
//       <hr />
//       <div className="card d-flex flex-wrap justify-content-center p-3 m-2">
//         <h5>Your Documents</h5>
//         <DocumentDownloadButtons
//           resumeUrl={user?.resumePdf}
//           aadhaarUrl={user?.aadhaarPdf}
//         />
//       </div>
//     </div>
//   );
// };

// export default EmployeeDashboard;


