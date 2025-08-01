import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../layout/DashboardLayout";
import MyProfile from "../pages/MyProfile";
import { Attendance } from "../pages/Attendance";
import AdminDashboard from "../pages/AdminHRDashboard";
import Logout from "../pages/Logout";
import EmployeeData from "../pages/EmployeeData";
import EmployeeDashboard from "../pages/EmployeeDashboard";
import AdminSettings from "../pages/AdminSettings";
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout children={undefined} />
          </ProtectedRoute>
        }
      >
        <Route path="admin-dashboard" element={<AdminDashboard />} />
        <Route path="emp-dashboard" element={<EmployeeDashboard />} />
        <Route path="profile" element={<MyProfile />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="logout" element={<Logout />} />
        <Route path="settings" element={<AdminSettings />} />

        <Route
          path="/dashboard/admin-dashboard/:id"
          element={<EmployeeData />}
        />
      </Route>

      {/* <Route
        path="/employees"
        element={
          <ProtectedRoute>
            <EmployeeList />
          </ProtectedRoute>
        }
      /> */}
    </Routes>
  );
};

export default AppRoutes;
