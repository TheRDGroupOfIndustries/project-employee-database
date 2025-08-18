import React, { type ChangeEvent, useState } from "react";
import { Col, Form, Row, Button } from "react-bootstrap";
import http from "../api/https";
import "./UpdateEmployee.css"; // ✅ External CSS theme file

interface PopulatedRef {
  _id: string;
  name?: string; // for Department
  title?: string; // for Role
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

interface UpdateEmployeeProps {
  employee: EmpData;
  departments: PopulatedRef[];
  roles: PopulatedRef[];
}

const UpdateEmployee: React.FC<UpdateEmployeeProps> = ({
  employee,
  departments,
  roles,
}) => {
  const [formData, setFormData] = useState({
    department:
      typeof employee.department === "string"
        ? employee.department
        : employee.department?._id,
    role:
      typeof employee.role === "string" ? employee.role : employee.role?._id,
    employmentType: employee.employmentType,
    isManagement: employee.isManagement,
    status: employee.status,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const parsedValue = name === "isManagement" ? value === "true" : value;

    setFormData((prev) => ({
      ...prev,
      [name]: parsedValue,
    }));
  };

  const updateEmployeeData = async () => {
    try {
      const payload = {
        department: formData.department,
        role: formData.role,
        employmentType: formData.employmentType,
        isManagement: formData.isManagement,
        status: formData.status,
      };

      await http.put(`/employee/${employee._id}`, payload);
      setSuccess("✅ Employee updated successfully.");
      setError("");

      window.location.reload();
    } catch (err: any) {
      setError(err.response?.data?.message || "Update failed");
      setSuccess("");
    }
  };

  const handleSubmit = () => {
    updateEmployeeData();
  };

  return (
    <div className="update-employee-form text-dark">
      <Row className="mb-3">
        <Col md={6}>
          <Form.Group controlId="department">
            <Form.Label>Department</Form.Label>
            <Form.Select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              {departments.map((dep) => (
                <option key={dep._id} value={dep._id}>
                  {dep.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group controlId="role">
            <Form.Label>Role</Form.Label>
            <Form.Select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="">Select Role</option>
              {roles.map((role) => (
                <option key={role._id} value={role._id}>
                  {role.title}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group controlId="employmentType">
            <Form.Label>Employment Type</Form.Label>
            <Form.Select
              name="employmentType"
              value={formData.employmentType}
              onChange={handleChange}
              required
            >
              <option value="">Select Type</option>
              <option value="Full-time">Full-time</option>
              <option value="Intern">Intern</option>
              <option value="Freelancer">Freelancer</option>
              <option value="Contract">Contract</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group controlId="isManagement">
            <Form.Label>Is Management?</Form.Label>
            <Form.Select
              name="isManagement"
              value={formData.isManagement ? "true" : "false"}
              onChange={handleChange}
            >
              <option value="true">Yes</option>
              <option value="false">No</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={4}>
          <Form.Group controlId="status">
            <Form.Label>Status</Form.Label>
            <Form.Select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <div className="d-flex justify-content-end mt-3">
        <Button className="btn-done btn-action" onClick={handleSubmit}>
          Done
        </Button>
      </div>

      {success && <p className="text-success mt-2">{success}</p>}
      {error && <p className="text-danger mt-2">{error}</p>}
    </div>
  );
};

export default UpdateEmployee;


// import React, { type ChangeEvent, useState } from "react";
// import { Col, Form, Row, Button } from "react-bootstrap";
// import http from "../api/https";

// interface PopulatedRef {
//   _id: string;
//   name?: string; // for Department
//   title?: string; // for Role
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

// interface UpdateEmployeeProps {
//   employee: EmpData;
//   departments: PopulatedRef[];
//   roles: PopulatedRef[];
// }

// const UpdateEmployee: React.FC<UpdateEmployeeProps> = ({
//   employee,
//   departments,
//   roles,
// }) => {
//   const [formData, setFormData] = useState({
//     department:
//       typeof employee.department === "string"
//         ? employee.department
//         : employee.department?._id,
//     role:
//       typeof employee.role === "string" ? employee.role : employee.role?._id,
//     employmentType: employee.employmentType,
//     isManagement: employee.isManagement,
//     status: employee.status,
//   });

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleChange = (
//     e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;

//     // Handle boolean conversion for isManagement
//     const parsedValue = name === "isManagement" ? value === "true" : value;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: parsedValue,
//     }));
//   };

//   const updateEmployeeData = async () => {
//     try {
//       const payload = {
//         department: formData.department,
//         role: formData.role,
//         employmentType: formData.employmentType,
//         isManagement: formData.isManagement,
//         status: formData.status,
//       };

//       await http.put(`/employee/${employee._id}`, payload);
//       setSuccess("Employee updated successfully.");
//       setError("");

//       // ✅ Simple page refresh
//       window.location.reload();
//     } catch (err: any) {
//       setError(err.response?.data?.message || "Update failed");
//       setSuccess("");
//     }
//   };

//   const handleSubmit = () => {
//     updateEmployeeData();
//   };

//   return (
//     <div className="text-dark">
//       <Row className="mb-3">
//         <Col md={6}>
//           <Form.Group controlId="department">
//             <Form.Label>Department</Form.Label>
//             <Form.Select
//               name="department"
//               value={formData.department}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Department</option>
//               {departments.map((dep) => (
//                 <option key={dep._id} value={dep._id}>
//                   {dep.name}
//                 </option>
//               ))}
//             </Form.Select>
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="role">
//             <Form.Label>Role</Form.Label>
//             <Form.Select
//               name="role"
//               value={formData.role}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Role</option>
//               {roles.map((role) => (
//                 <option key={role._id} value={role._id}>
//                   {role.title}
//                 </option>
//               ))}
//             </Form.Select>
//           </Form.Group>
//         </Col>
//       </Row>

//       <Row className="mb-3">
//         <Col md={6}>
//           <Form.Group controlId="employmentType">
//             <Form.Label>Employment Type</Form.Label>
//             <Form.Select
//               name="employmentType"
//               value={formData.employmentType}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Type</option>
//               <option value="Full-time">Full-time</option>
//               <option value="Intern">Intern</option>
//               <option value="Freelancer">Freelancer</option>
//               <option value="Contract">Contract</option>
//             </Form.Select>
//           </Form.Group>
//         </Col>

//         <Col md={6}>
//           <Form.Group controlId="isManagement">
//             <Form.Label>Is Management?</Form.Label>
//             <Form.Select
//               name="isManagement"
//               value={formData.isManagement ? "true" : "false"}
//               onChange={handleChange}
//             >
//               <option value="true">Yes</option>
//               <option value="false">No</option>
//             </Form.Select>
//           </Form.Group>
//         </Col>

//         <Col md={4}>
//           <Form.Group controlId="status">
//             <Form.Label>Status</Form.Label>
//             <Form.Select
//               name="status"
//               value={formData.status}
//               onChange={handleChange}
//             >
//               <option value="Active">Active</option>
//               <option value="Inactive">Inactive</option>
//             </Form.Select>
//           </Form.Group>
//         </Col>
//       </Row>

//       <div className="d-flex justify-content-end mt-3">
//         <Button variant="success" onClick={handleSubmit}>
//           Done
//         </Button>
//       </div>

//       {success && <p className="text-success mt-2">{success}</p>}
//       {error && <p className="text-danger mt-2">{error}</p>}
//     </div>
//   );
// };

// export default UpdateEmployee;


