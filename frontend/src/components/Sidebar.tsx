import {
  CDBSidebar,
  CDBSidebarHeader,
  CDBSidebarMenuItem,
  CDBSidebarContent,
  CDBSidebarMenu,
  CDBSidebarFooter,
} from "cdbreact";
import { getUserFromToken } from "../utils/getUserFromToken";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const user = getUserFromToken();
  const [collapsed, setCollapsed] = useState(window.innerWidth < 900);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  useEffect(() => {
    const handleResize = () => {
      setCollapsed(window.innerWidth < 1000);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getLabel = (text: string) => (collapsed ? null : text);

  const navigate = useNavigate();

  return (
    <CDBSidebar
      textColor="#333"
      backgroundColor="#f4f4f4"
      style={{
        height: "100%",
        transition: "all 0.3s ease",
        width: collapsed ? "70px" : "250px",
      }}
    >
      <CDBSidebarHeader
        prefix={
          <div onClick={toggleSidebar} style={{ cursor: "pointer" }}>
            <i className="fa fa-bars" />
            {!collapsed && <span style={{ marginLeft: "10px" }}></span>}
          </div>
        }
      >
        {!collapsed &&
          (user?.role === "Admin"
            ? "Admin Panel"
            : user?.role === "HR"
            ? "HR Panel"
            : "Employee Panel")}
      </CDBSidebarHeader>

      <CDBSidebarContent>
        <CDBSidebarMenu>
          {(() => {
            let menuItems;

            if (user?.role === "Admin") {
              menuItems = (
                <div>
                  <Link
                    to="/dashboard/admin-dashboard"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <CDBSidebarMenuItem icon="users">
                      {getLabel("Dashboard")}
                    </CDBSidebarMenuItem>
                  </Link>
                  <Link
                    to="/dashboard/profile"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <CDBSidebarMenuItem icon="user">
                      {getLabel("Admin Profile")}
                    </CDBSidebarMenuItem>
                  </Link>

                  <Link
                    to="/dashboard/settings"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <CDBSidebarMenuItem icon="cog">
                      {getLabel("Settings")}
                    </CDBSidebarMenuItem>
                  </Link>

                  <div
                    onClick={() => {
                      localStorage.removeItem("token");
                      navigate("/");
                    }}
                  >
                    <CDBSidebarMenuItem
                      icon="sign-out"
                      style={{ color: "red" }}
                    >
                      {getLabel("Logout")}
                    </CDBSidebarMenuItem>
                  </div>
                </div>
              );
            } else if (user?.role === "HR") {
              menuItems = (
                <div>
                  <Link
                    to="/dashboard/admin-dashboard"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <CDBSidebarMenuItem icon="users">
                      {getLabel("Dashboard")}
                    </CDBSidebarMenuItem>
                  </Link>
                  <Link
                    to="/dashboard/profile"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <CDBSidebarMenuItem icon="user">
                      {getLabel("My Profile")}
                    </CDBSidebarMenuItem>
                  </Link>
                  <div
                    onClick={() => {
                      localStorage.removeItem("token");
                      navigate("/");
                    }}
                  >
                    <CDBSidebarMenuItem
                      icon="sign-out"
                      style={{ color: "red" }}
                    >
                      {getLabel("Logout")}
                    </CDBSidebarMenuItem>
                  </div>
                </div>
              );
            } else {
              menuItems = (
                <div>
                  <Link
                    to="/dashboard/emp-dashboard"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <CDBSidebarMenuItem icon="dashboard">
                      {getLabel("My Profile")}
                    </CDBSidebarMenuItem>
                  </Link>
                  <Link
                    to="/dashboard/profile"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <CDBSidebarMenuItem icon="user">
                      {getLabel("My Profile")}
                    </CDBSidebarMenuItem>
                  </Link>
                  <div
                    onClick={() => {
                      localStorage.removeItem("token");
                      navigate("/");
                    }}
                  >
                    <CDBSidebarMenuItem
                      icon="sign-out"
                      style={{ color: "red" }}
                    >
                      {getLabel("Logout")}
                    </CDBSidebarMenuItem>
                  </div>
                  {/* <Link
                    to="/dashboard/attendance"
                    style={{ textDecoration: "none", color: "inherit" }}
                  >
                    <CDBSidebarMenuItem icon="calendar">
                      {getLabel("My Attendance")}
                    </CDBSidebarMenuItem>
                  </Link> */}
                </div>
              );
            }

            return menuItems;
          })()}
        </CDBSidebarMenu>
      </CDBSidebarContent>

      <CDBSidebarFooter style={{ textAlign: "center" }}>
        {!collapsed && <div style={{ padding: "20px 5px" }}>RD Group ©️</div>}
      </CDBSidebarFooter>
    </CDBSidebar>
  );
};

export default Sidebar;
