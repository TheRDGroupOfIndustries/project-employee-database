import { useEffect, useRef, useState } from "react";
import EmployeeCard from "../components/EmployeeCard";
import EmployeeFilters from "../components/EmployeeFilter";
import { getAllEmployees } from "../api/employeeService";
import { AddEmployee, type AddEmployeeRef } from "../components/AddEmployee";
import Modal from "react-bootstrap/Modal";
import { Link } from "react-router-dom";
import ImportCsvButton from "../components/ImportCsvButton";
import ExportCsvButton from "../components/ExportCSVButton";
import { getUserFromToken, type DecodedToken } from "../utils/getUserFromToken";
import "./AdminDashboard.css"; 

interface Employee {
  _id: string;
  fullName: string;
  empCode: string;
  joiningDate: string;
  profileImage?: string | null;
  role?: {
    title: string;
  };
}

const AdminDashboard = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [modalShow, setModalShow] = useState(false);
  const [sortCriteria, setSortCriteria] = useState<string>("name");
  const [roleFilter, setRoleFilter] = useState<string>("");
  const [user, setUser] = useState<DecodedToken>();
  const [activeCount, setActiveCount] = useState(0);
  const [inactiveCount, setInactiveCount] = useState(0);

  const ref = useRef<AddEmployeeRef>(null);

  useEffect(() => {
    const tokenUser = getUserFromToken();
    if (tokenUser) {
      setUser(tokenUser);
    }
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await getAllEmployees({
        sortBy: sortCriteria,
        role: roleFilter,
      });
      setEmployees(res.data.data);
      setActiveCount(res.data.active);
      setInactiveCount(res.data.inactive);
    } catch (error) {
      console.error("Failed to fetch employees", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [sortCriteria, roleFilter]);

  const handleClick = () => {
    if (ref.current) {
      ref.current.handleSubmit();
    }
  };

  const sortAndFilterEmployees = (employees: Employee[]) => {
    if (!Array.isArray(employees)) return [];

    const admins = employees.filter(
      (emp) => emp.role?.title?.toLowerCase() === "admin"
    );
    const nonAdmins = employees.filter(
      (emp) => emp.role?.title?.toLowerCase() !== "admin"
    );

    const sorted = [...nonAdmins].sort((a, b) => {
      switch (sortCriteria) {
        case "name":
          return a.fullName.localeCompare(b.fullName);
        case "joiningDate":
          return (
            new Date(a.joiningDate).getTime() -
            new Date(b.joiningDate).getTime()
          );
        case "role":
          return (a.role?.title || "").localeCompare(b.role?.title || "");
        default:
          return 0;
      }
    });

    return [...admins, ...sorted];
  };

  return (
    <div className="admin-dashboard">
      <div className="container py-4">
        {/* Header Section */}
        <div className="dashboard-header">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
            <div>
              <h2 className="mb-1 fw-semibold text-dark dashboard-title">
                Dashboard{" "}
                <span className="highlight">
                  ({user?.name} - {user?.role})
                </span>
              </h2>
              <p className="text-muted mb-0 dashboard-subtitle">
                All employees of the company are listed here
              </p>
            </div>
            <div className="d-flex gap-2 dashboard-buttons flex-wrap">
    <ImportCsvButton className="btn-secondary-style" />
    <ExportCsvButton className="btn-secondary-style" />
    <button className="btn-primary-style" onClick={() => setModalShow(true)}>
      Add Employee
    </button>
  </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="d-flex flex-wrap stats-container gap-3 mb-4">
          <div className="stats-card">
            <h6>Total Employees</h6>
            <h2>{employees.length}</h2>
          </div>
          <div className="stats-card">
            <h6>Active</h6>
            <h2>{activeCount}</h2>
          </div>
          <div className="stats-card">
            <h6>Inactive</h6>
            <h2>{inactiveCount}</h2>
          </div>
        </div>

        {/* Modal */}
        <Modal show={modalShow} onHide={() => setModalShow(false)} centered>
          <div className="dashboard-modal">
            <AddEmployee ref={ref} />
            <div className="btn-div d-flex flex-wrap justify-content-end">
              <button
                onClick={() => setModalShow(false)}
                className="btn-secondary-style"
              >
                Close
              </button>
              <button onClick={handleClick} className="btn-primary-style">
                Add
              </button>
            </div>
          </div>
        </Modal>

        {/* Filters */}
        <div className="dashboard-filters">
          <EmployeeFilters
            onSortChange={setSortCriteria}
            onRoleFilterChange={setRoleFilter}
            roleFilter={roleFilter}
          />
        </div>

        {/* Employee Cards */}
        <div className="row g-3">
          {sortAndFilterEmployees(employees).map((emp) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex"
              key={emp._id}
            >
              <Link
                to={`/dashboard/admin-dashboard/${emp._id}`}
                className="employee-link"
              >
                <div className="w-100 h-100">
                  <EmployeeCard employee={emp} />
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;


// import { useEffect, useRef, useState } from "react";
// import EmployeeCard from "../components/EmployeeCard";
// import EmployeeFilters from "../components/EmployeeFilter";
// import { getAllEmployees } from "../api/employeeService";
// import { AddEmployee, type AddEmployeeRef } from "../components/AddEmployee";
// import Modal from "react-bootstrap/Modal";
// import { Link } from "react-router-dom";
// import ImportCsvButton from "../components/ImportCsvButton";
// import ExportCsvButton from "../components/ExportCSVButton";
// import { getUserFromToken, type DecodedToken } from "../utils/getUserFromToken";

// interface Employee {
//   _id: string;
//   fullName: string;
//   empCode: string;
//   joiningDate: string;
//   profileImage?: string | null;
//   role?: {
//     title: string;
//   };
// }

// const AdminDashboard = () => {
//   const [employees, setEmployees] = useState<Employee[]>([]);
//   const [modalShow, setModalShow] = useState(false);
//   const [sortCriteria, setSortCriteria] = useState<string>("name");
//   const [roleFilter, setRoleFilter] = useState<string>("");
//   const [user, setUser] = useState<DecodedToken>();
//   const [activeCount, setActiveCount] = useState(0);
//   const [inactiveCount, setInactiveCount] = useState(0);

//   const ref = useRef<AddEmployeeRef>(null);
//   useEffect(() => {
//     const tokenUser = getUserFromToken();
//     if (tokenUser) {
//       setUser(tokenUser);
//     }
//   }, []);

//   const fetchEmployees = async () => {
//     try {
//       const res = await getAllEmployees({
//         sortBy: sortCriteria,
//         role: roleFilter,
//       });
//       setEmployees(res.data.data);
//       setActiveCount(res.data.active);
//       setInactiveCount(res.data.inactive);
//     } catch (error) {
//       console.error("Failed to fetch employees", error);
//     }
//   };

//   useEffect(() => {
//     fetchEmployees();
//   }, [sortCriteria, roleFilter]);

//   const handleClick = () => {
//     if (ref.current) {
//       ref.current.handleSubmit();
//     }
//   };

//   const sortAndFilterEmployees = (employees: Employee[]) => {
//     if (!Array.isArray(employees)) return [];

//     const admins = employees.filter(
//       (emp) => emp.role?.title?.toLowerCase() === "admin"
//     );
//     const nonAdmins = employees.filter(
//       (emp) => emp.role?.title?.toLowerCase() !== "admin"
//     );

//     const sorted = [...nonAdmins].sort((a, b) => {
//       switch (sortCriteria) {
//         case "name":
//           return a.fullName.localeCompare(b.fullName);
//         case "joiningDate":
//           return (
//             new Date(a.joiningDate).getTime() -
//             new Date(b.joiningDate).getTime()
//           );
//         case "role":
//           return (a.role?.title || "").localeCompare(b.role?.title || "");
//         default:
//           return 0;
//       }
//     });

//     return [...admins, ...sorted];
//   };

//   return (
//     <div className="container py-4">
//       <h4 className="mb-3 fw-bold">
//         Dashboard{" "}
//         <span className="text-muted">
//           ({user?.name} - {user?.role})
//         </span>
//       </h4>

//       <div className="d-flex flex-wrap gap-3 mb-4">
//         <div
//           className="card p-3 flex-fill text-center"
//           style={{ minWidth: "200px" }}
//         >
//           <h5>Total Employees</h5>
//           <h2>{employees.length}</h2>
//         </div>
//         <div
//           className="card p-3 flex-fill text-center"
//           style={{ minWidth: "200px" }}
//         >
//           <h5>Active</h5>
//           <h2>{activeCount}</h2>
//         </div>
//         <div
//           className="card p-3 flex-fill text-center"
//           style={{ minWidth: "200px" }}
//         >
//           <h5>Inactive</h5>
//           <h2>{inactiveCount}</h2>
//         </div>
//       </div>
//       <div className="d-flex">
//         <ImportCsvButton /> <ExportCsvButton />
//         <button className="m-2 btn btn-dark" onClick={() => setModalShow(true)}>
//           Add Employee
//         </button>
//       </div>
//       <Modal show={modalShow} onHide={() => setModalShow(false)}>
//         <div>
//           <AddEmployee ref={ref} />
//           <div className="btn-div d-flex">
//             <button
//               onClick={() => setModalShow(false)}
//               className="m-3 border border-1 border-dark px-3 py-1 rounded"
//             >
//               Close
//             </button>
//             <button
//               onClick={handleClick}
//               className="m-3 bg-dark text-white border border-1 border-dark px-3 py-1 rounded"
//             >
//               Add
//             </button>
//           </div>
//         </div>
//       </Modal>

//       <EmployeeFilters
//         onSortChange={setSortCriteria}
//         onRoleFilterChange={setRoleFilter}
//         roleFilter={roleFilter}
//       />

//       <div className="row g-4">
//         {sortAndFilterEmployees(employees).map((emp) => (
//           <div className="col-sm-6 col-md-4 col-lg-3 d-flex" key={emp._id}>
//             <Link
//               to={`/dashboard/admin-dashboard/${emp._id}`}
//               style={{
//                 textDecoration: "none",
//                 color: "inherit",
//                 width: "100%",
//               }}
//             >
//               <div className="w-100 h-100">
//                 <EmployeeCard employee={emp} />
//               </div>
//             </Link>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;
