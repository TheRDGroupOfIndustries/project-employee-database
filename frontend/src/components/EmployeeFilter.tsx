import { useEffect, useState } from "react";
import { Form, InputGroup } from "react-bootstrap";
import http from "../api/https";

interface EmployeeFiltersProps {
  onSortChange: (criteria: string) => void;
  onRoleFilterChange: (role: string) => void;
  roleFilter: string;
}

const EmployeeFilters = ({
  onSortChange,
  onRoleFilterChange,
  roleFilter,
}: EmployeeFiltersProps) => {
  const [roles, setRoles] = useState<string[]>([]);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const res = await http.get("/master/role");
        setRoles(res.data.roles.map((r: any) => r.title));
      } catch (err) {
        console.error("Failed to load roles", err);
      }
    };
    fetchRoles();
  }, []);

  return (
    <div className="d-flex flex-wrap gap-3 my-3 justify-content-between align-items-center">
      {/* <InputGroup style={{ maxWidth: "300px" }}>
        <Form.Control placeholder="Search by name or code..." disabled />
      </InputGroup> */}

      <div className="d-flex gap-2 align-items-center">
        <Form.Select
          style={{ width: "150px" }}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="name">Sort name</option>
          <option value="joiningDate">Joining date</option>
          <option value="role">Sort by role</option>
        </Form.Select>

        <Form.Select
          style={{ width: "150px" }}
          value={roleFilter}
          onChange={(e) => onRoleFilterChange(e.target.value)}
        >
          <option value="">All Roles</option>
          {roles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </Form.Select>
      </div>
    </div>
  );
};

export default EmployeeFilters;
