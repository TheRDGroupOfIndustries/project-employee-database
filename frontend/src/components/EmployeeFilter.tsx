import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import http from "../api/https";
import "./EmployeeFilters.css"; // ✅ Import CSS file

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
    <div className="employee-filters">
      <div className="filters-select-group">
        {/* Sort Dropdown */}
        <Form.Select
          className="filter-select"
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="name">Sort name</option>
          <option value="joiningDate">Joining date</option>
          <option value="role">Sort by role</option>
        </Form.Select>

        {/* Role Filter Dropdown */}
        <Form.Select
          className="filter-select"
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
