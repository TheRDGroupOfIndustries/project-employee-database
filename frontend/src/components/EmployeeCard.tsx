import React from "react";
import "./EmployeeCard.css";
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

const EmployeeCard: React.FC<{ employee: Employee }> = ({ employee }) => {

  const empStyle = {
    background: "linear-gradient(135deg, white, lightgrey)",
  };

  return (
    <div
      className="card emp-card border-1 shadow-sm h-100"
      style={empStyle}
    >
      <div className="card-body text-center">
        <img
          src={
            employee.profileImage ||
            "https://static.vecteezy.com/system/resources/thumbnails/048/926/084/small_2x/silver-membership-icon-default-avatar-profile-icon-membership-icon-social-media-user-image-illustration-vector.jpg"
          }
          alt="Profile"
          className="rounded-circle mb-3"
          style={{
            width: "70px",
            height: "70px",
            objectFit: "cover",
            border: "2px solid #dee2e6",
          }}
        />
        <h6 className="fw-semibold mb-1">{employee.fullName}</h6>
        <p className="text-muted mb-1" style={{ fontSize: "0.875rem" }}>
          <i className="bi bi-person-badge me-1"></i>Emp Code:{" "}
          {employee.empCode}
        </p>
        <p className="text-muted mb-0" style={{ fontSize: "0.875rem" }}>
          <i className="bi bi-calendar-event me-1"></i>
          Joined: {new Date(employee.joiningDate).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default EmployeeCard;
