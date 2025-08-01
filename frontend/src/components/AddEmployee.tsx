type FormControlElement =
  | HTMLInputElement
  | HTMLTextAreaElement
  | HTMLSelectElement;
import { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import { Card, Col, Form, Row } from "react-bootstrap";
import http from "../api/https";
import { addEmployee } from "../api/employeeService";
import axios from "axios";
import SimpleAlert from "./SimpleAlert";

export interface Role {
  _id: string;
  title: string;
}

export interface Department {
  _id: string;
  name: string;
}

export interface EmployeeData {
  _id: string;
  fullName: string;
  empCode: string;
  email: string;
  password: string;
  department: string;
  role: string;
  joiningDate: string;
  employmentType: string;
  status: string;
  isManagement: boolean;
}

export interface AddEmployeeRef {
  handleSubmit: () => void;
}

export const AddEmployee = forwardRef<AddEmployeeRef, {}>((_props, ref) => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [currentRole, setCurrentRole] = useState<string>("");

  const [employee, setEmployee] = useState<EmployeeData>({
    _id: "",
    fullName: "",
    empCode: "",
    email: "",
    department: "",
    password: "",
    role: "",
    joiningDate: "",
    employmentType: "Full-time",
    status: "Active",
    isManagement: false,
  });

  const [alertInfo, setAlertInfo] = useState({
    show: false,
    message: "",
    variant: "info" as "info" | "success" | "danger", // Cast to union type
  });
  //for error
  //   const [show, setShow] = useState(false);
  //   const handleClose = () => setShow(false);
  //   const handleShow = () => setShow(true);

  const handleSubmit = async () => {
  try {
    const res = await addEmployee(employee);
    console.log("Employee Created:", res?.data || res);

    // Reset employee form
    setEmployee({
      _id: "",
      fullName: "",
      empCode: "",
      email: "",
      department: "",
      password: "",
      role: "",
      joiningDate: "",
      employmentType: "Full-time",
      status: "Active",
      isManagement: false,
    });

    // Show success alert
    setAlertInfo({
      show: true,
      message: "User Created Successfully!",
      variant: "success",
    });

    // Hide alert after 3 seconds
    setTimeout(() => {
      setAlertInfo((prev) => ({ ...prev, show: false }));
    }, 3000);
  } catch (error) {
    let errorMessage = "Failed to complete action.";

    if (axios.isAxiosError(error)) {
      errorMessage = error.response?.data?.message || error.message;
      console.error("Axios Error:", errorMessage);
    } else if (error instanceof Error) {
      errorMessage = error.message;
      console.error("Unexpected Error:", errorMessage);
    } else {
      console.error("Unknown error:", error);
    }

    setAlertInfo({
      show: true,
      message: errorMessage,
      variant: "danger",
    });

    setTimeout(() => {
      setAlertInfo((prev) => ({ ...prev, show: false }));
    }, 5000);
  }
};


  useImperativeHandle(ref, () => ({
    handleSubmit,
  }));

  const handleChange = (e: React.ChangeEvent<FormControlElement>) => {
    const { name, value } = e.target;
    setEmployee((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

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
    for (let i = 0; i < roles.length; i++) {
      if (roles[i]._id === employee.role) {
        setCurrentRole(roles[i].title);
        break;
      }
    }
  }, [employee.role, roles]);

  console.log(currentRole);
  console.log(employee.password);

  return (
    <Card className="p-4 mb-4 rounded-3 shadow-sm border-0 bg-transparent">
      <Card.Title className="mb-3">Employee Details</Card.Title>
      {alertInfo.show && (
        <SimpleAlert
          show={true}
          message={alertInfo.message}
          variant={alertInfo.variant}
          dismissible={true}
          onClose={() => setAlertInfo((prev) => ({ ...prev, show: false }))}
        />
      )}

      <Form>
        <Row>
          <Col md={6}>
            <Form.Group controlId="fullName" className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="fullName"
                value={employee.fullName}
                onChange={handleChange}
                required={true}
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="email" className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                name="email"
                type="email"
                value={employee.email}
                onChange={handleChange}
                required={true}
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="role" className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select
                name="role"
                value={employee.role}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Role --</option>
                {roles.map((role) => (
                  <option key={role._id} value={role._id}>
                    {role.title}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>

          {(currentRole === "HR" || currentRole === "Admin") && (
            <Col md={6}>
              <Form.Group controlId="password" className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  name="password"
                  type="password"
                  value={employee.password}
                  onChange={handleChange}
                  required={true}
                />
              </Form.Group>
            </Col>
          )}

          <Col md={6}>
            <Form.Group controlId="department" className="mb-3">
              <Form.Label>Department</Form.Label>
              <Form.Select
                name="department"
                value={employee.department}
                onChange={handleChange}
                required
              >
                <option value="">-- Select Department --</option>{" "}
                {departments.map((d) => (
                  <option key={d._id} value={d._id}>
                    {d.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="joiningDate" className="mb-3">
              <Form.Label>Joining Date</Form.Label>
              <Form.Control
                name="joiningDate"
                type="date"
                value={employee.joiningDate}
                onChange={handleChange}
                required={true}
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="employmentType" className="mb-3">
              <Form.Label>Employee Type</Form.Label>
              <Form.Select
                name="employmentType"
                value={employee.employmentType}
                onChange={handleChange}
                required={true}
              >
                <option value="Full-time">Full-time</option>
                <option value="Intern">Intern</option>
                <option value="Freelance">Freelancer</option>
                <option value="Contract">Contract</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="status" className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                name="status"
                value={employee.status}
                onChange={handleChange}
                required={true}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="isManagement" className="mb-3">
              <Form.Label>Is Management?</Form.Label>
              <Form.Select
                name="isManagement"
                value={employee.isManagement ? "true" : "false"}
                onChange={(e) =>
                  setEmployee((prev) => ({
                    ...prev,
                    isManagement: e.target.value === "true",
                  }))
                }
                required
              >
                <option value="false">No</option>
                <option value="true">Yes</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
      </Form>
    </Card>
  );
});
